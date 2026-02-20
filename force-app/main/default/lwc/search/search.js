const handleLocalSearch = (filterRecord, localSearchKey, searchfields) => {
    letfilteredRecord = filterRecord.slice().filter(
        (object) => {
            return searching(object, localSearchKey, searchfields);
        });
    return filteredRecord;
}
const searching = (object, localSearchKey, searchfields) => {
    letresult = false;
    for (let i = 0; i < searchfields.length; i++) {
        if (object[searchfields[i]] && (object[searchfields[i]].toString().toLowerCase())
            .includes(localSearchKey.toLowerCase())) {
            result = true;
            break;
        }
    }
    return result;
}
export { handleLocalSearch }