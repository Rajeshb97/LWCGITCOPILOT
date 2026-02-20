const addTabNameAndURL = (data) => {
    return data.wrappedCases.map((value) => {
        return getDisplayTabName(value);
    });
}
const getDisplayTabName = (value) => {
    let processedCases = getCaseUrl(value);
    return {
        ...processedCases,
        displayTab: getTabName(value)
    };
}
const getCaseUrl = (value) => {
    let val = { ...value };
    val.cases = value.cases.map(element => {
        return getUrl(element);
    });
    return val;
}
const getUrl = (value) => {
    return {
        ...value,
        AccountName: value.Account ? value.Account.Name : null,
        LastModifiedName: value.LastModifiedBy ? value.LastModifiedBy.Name : null,
        URL: `/lightning/r/Case/${value.Id}/view`
    }
}
const getTabName = (value) => {
    return value.tabName + '(' + value.totalCases + ')';
}
const getTotalCases = (data, selectedQueue) => {
    let totalCases;
    data.forEach((value) => {
        if (value.queueName == selectedQueue) {
            totalCases = value.totalCases;
        }
    });
    return totalCases;
}
export {
    addTabNameAndURL,
    getDisplayTabName,
    getCaseUrl,
    getTotalCases,
    getUrl
}