import { LightningElement, wire, track, api } from 'lwc';
import { addTabNameAndURL, getDisplayTabName, getCaseUrl, getUrl, getTotalCases } from 'c/recordProcessor'
//import { columns, queueWithActiveValue, searchfields } from 'c/constant'
import { handleLocalSearch } from 'c/search'
import getDropDownOptions from '@salesforce/apex/CaseController.getDropDownOptions';
import getTabListWithQueue from '@salesforce/apex/CaseController.getWrapCases';
import getWrapCasesForSelectedQueue from '@salesforce/apex/CaseController.getWrapCasesForSelectedQueue';
import getCases from '@salesforce/apex/CaseController.findCases';

export default class FicCenter extends LightningElement {
    @api options = [];
    activeTab;
    columns;
    queueWithActiveValue;
    searchfields;
    selectedQueue;
    totalPage;
    totalRecords;
    currentPage;
    selectedQueueCases;
    offsetValue = 0;
    pageNumber = 0;
    tabsData;
    pageSize = 1;
    SBU = 'AVAF';
    globalSearchKey;
    localSearchKey;
    casesToBeDisplay = [];
    copyCasesToBeDisplay = [];
    filterGlobalCases = [];
    localSearchRecords = [];
    isFilterGlobalCases;
    globalSearchTable;
    selectedOption = '';
    data;
    cases;
    isCases;
    isLoaded = false;
    buttonValue = true;
    isCases = false;
    @wire(getDropDownOptions, { SBU: '$SBU', pageSize: '$pageSize' })
    getData({ data, error }) {
        if (data) {
            this.columns = columns;
            this.queueWithActiveValue = queueWithActiveValue;
            this.searchfields = searchfields;
            this.initializeData(data);
            this.hideSpinner();
        }
        else if (error) {
            console.log('Error: ' + error);
        }
    }
    initializeData(data) {
        this.data = data;
        this.resetData(data);
        this.selectedOption = data.dropdownOptions[0];
        this.options = this.getDropDownOption(data);
    }
    resetData(data) {
        this.tabsData = addTabNameAndURL(data);
    }
    setDisplayCases(cases) {
        this.casesToBeDisplay = [...cases];
        this.copyCasesToBeDisplay = [...this.casesToBeDisplay];
    }
    pagination() {
        this.totalRecords = getTotalCases(this.tabsData, this.selectedQueue);
        this.setPagination();
    }
    setPagination() {
        this.totalPage = this.totalRecords % this.pageSize == 0 ? this.totalRecords / this.pageSize : parseInt(this.totalRecords / this.pageSize) + 1;
    }
    getDropDownOption(data) {
        return data.dropdownOptions.map(option => {
            return this.getWrappedOption(option)
        });
    }
    getWrappedOption(option) {
        return {
            label: option,
            value: option
        };
    }
    showSpinner() {
        this.isLoaded = false;
    }
    hideSpinner() {
        this.isLoaded = true;
    }
    handleOptionChange(event) {
        this.selectedOption = event.detail.value;
        this.showSpinner();
        getTabListWithQueue({
            SBU: this.SBU,
            selectedOption: this.selectedOption,
            offsetValue: this.offsetValue,
            pageSize: this.pageSize
        })
            .then((result) => {
                console.log('Data: ' + JSON.stringify(result));
                this.resetData(result);
            });
        this.hideSpinner();
    }
    getCasesForActiveTab() {
        this.tabsData.forEach((value) => {
            if (value.queueName == this.selectedQueue) {
                this.cases = [...value.cases];
            }
        });
    }
    handleActiveTab(event) {
        this.setCurrentPageAndPageNumber();
        this.selectedQueue = event.target.value;
        this.activeTab = event.target.title;
        this.buttonValue = this.queueWithActiveValue.get(this.selectedQueue);
        this.getOffsetValue();
        this.getCasesForActiveTab();
        this.setDisplayCases(this.cases);
        this.pagination();
        this.isCases = this.casesToBeDisplay.length > 0 ? true : false;
    }
    setCurrentPageAndPageNumber() {
        this.currentPage = 1;
        this.pageNumber = 0;
    }
    handleNext() {
        ++this.pageNumber;
        ++this.currentPage;
        this.getOffsetValue();
        this.getSelectedQueueCases();
    }
    handlePrevious() {
        --this.pageNumber;
        --this.currentPage;
        this.getOffsetValue();
        this.getSelectedQueueCases();
    }
    getdisableNext() {
        return this.currentPage <= 1;
    }
    getdisablePrevious() {
        return this.currentPage >= this.totalPage;
    }
    getOffsetValue() {
        this.offsetValue = this.pageNumber * this.pageSize;
    }
    getSelectedQueueCases() {
        getWrapCasesForSelectedQueue({
            queueName: this.selectedQueue,
            tabName: this.activeTab,
            offsetValue: this.offsetValue,
            pageSize: this.pageSize
        })
            .then((result) => {
                this.setDisplayCases(this.updateQueueCases(result).cases);
            });
    }
    updateQueueCases(result) {
        return getCaseUrl(result);
    }
    handleSearchKey(event) {
        this.globalSearchKey = event.target.value;
        if (this.globalSearchKey == 0) {
            this.resetGlobalSearchField();
        }
    }
    resetGlobalSearchField() {
        this.isFilterGlobalCases = false;
        this.globalSearchKey = '';
    }
    handleGlobalSearch() {
        this.isFilterGlobalCases = true;
        getCases({ searchKeyWord: this.globalSearchKey })
            .then((result) => {
                this.filterGlobalCases = result.slice().map(
                    value => {
                        return getUrl(value);
                    }
                );
                console.log('Search value: ' + JSON.stringify(this.filterGlobalCases));
            })
            .catch((error) => {
                this.error = error;
            });
    }
    handleLocalSearchKey(event) {
        this.localSearchKey = event.target.value;
        this.casesToBeDisplay = handleLocalSearch(this.copyCasesToBeDisplay, this.localSearchKey, this.searchfields);
        this.totalRecords = this.casesToBeDisplay.length;
        letpage = this.currentPage;
        letpageNumber = this.pageNumber;
        this.setCurrentPageAndPageNumber();
        this.setPagination();
        if (this.localSearchKey.length == 0) {
            this.pagination();
            this.pageNumber = pageNumber;
            this.currentPage = page
            this.resetLocalSearchField();
        }
    }
    resetLocalSearchField() {
        this.casesToBeDisplay = [...this.copyCasesToBeDisplay];
    }

    handleTabView() {
        this.isTabView = true;
    }

    handleDropdownView() {
        this.isTabView = false;
    }

    handleQueueChange(event) {
        this.selectedQueue = event.detail.value;
        this.getQueueDataForSelectedView();
    }

    getQueueDataForSelectedView() {
        this.setCurrentPageAndPageNumber();
        this.activeTab = this.tabsData.find(tab => tab.queueName === this.selectedQueue)?.tabName;
        this.buttonValue = this.queueWithActiveValue.get(this.selectedQueue);
        this.getCasesForActiveTab();
        this.setDisplayCases(this.cases);
        this.pagination();
        this.isCases = this.casesToBeDisplay.length > 0;
    }

    handleActiveTab(event) {
        this.setCurrentPageAndPageNumber();
        this.selectedQueue = event.target.value;
        this.activeTab = event.target.title;
        this.buttonValue = this.queueWithActiveValue.get(this.selectedQueue);
        this.getOffsetValue();
        this.getCasesForActiveTab();
        this.setDisplayCases(this.cases);
        this.pagination();
        this.isCases = this.casesToBeDisplay.length > 0;
    }

    setCurrentPageAndPageNumber() {
        this.currentPage = 1;
        this.pageNumber = 0;
    }

    handleNext() {
        this.pageNumber++;
        this.currentPage++;
        this.getOffsetValue();
        this.getSelectedQueueCases();
    }

    handlePrevious() {
        this.pageNumber--;
        this.currentPage--;
        this.getOffsetValue();
        this.getSelectedQueueCases();
    }

    get disableNext() {
        return this.currentPage <= 1;
    }

    get disablePrevious() {
        return this.currentPage >= this.totalPage;
    }

    getOffsetValue() {
        this.offsetValue = this.pageNumber * this.pageSize;
    }

    getSelectedQueueCases() {
        getWrapCasesForSelectedQueue({
            queueName: this.selectedQueue,
            tabName: this.activeTab,
            offsetValue: this.offsetValue,
            pageSize: this.pageSize
        }).then(result => {
            this.setDisplayCases(getCaseUrl(result).cases);
        });
    }

    getCasesForActiveTab() {
        this.tabsData.forEach(value => {
            if (value.queueName === this.selectedQueue) {
                this.cases = [...value.cases];
            }
        });
    }

    handleSearchKey(event) {
        this.globalSearchKey = event.target.value;
        if (!this.globalSearchKey) {
            this.resetGlobalSearchField();
        }
    }

    resetGlobalSearchField() {
        this.isFilterGlobalCases = false;
        this.globalSearchKey = '';
    }

    handleGlobalSearch() {
        this.isFilterGlobalCases = true;
        getCases({ searchKeyWord: this.globalSearchKey })
            .then(result => {
                this.filterGlobalCases = result.map(record => getUrl(record));
            })
            .catch(error => {
                console.error('Error in global search', error);
            });
    }

    handleLocalSearchKey(event) {
        this.localSearchKey = event.target.value;
        const filtered = handleLocalSearch(this.copyCasesToBeDisplay, this.localSearchKey, this.searchfields);
        this.casesToBeDisplay = filtered;
        this.totalRecords = filtered.length;

        const prevPage = this.currentPage;
        const prevPageNumber = this.pageNumber;
        this.setCurrentPageAndPageNumber();
        this.setPagination();

        if (!this.localSearchKey) {
            this.pagination();
            this.pageNumber = prevPageNumber;
            this.currentPage = prevPage;
            this.resetLocalSearchField();
        }
    }

    resetLocalSearchField() {
        this.casesToBeDisplay = [...this.copyCasesToBeDisplay];
    }
}