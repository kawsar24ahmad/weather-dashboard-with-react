const getFormattedDate = (value, type, inMl) => {
    if (type == '') {
        return value;
    }
    if (!inMl) {
        value *= 1000;
    }

    const date = new Date(value);

    let options;

    if (type == 'date') {
        options = {
            day: 'numeric',
            weekday: 'short',
            year: 'numeric',
            month: 'short'
        }
    } else if (type == 'time') {
        options = {
            hour: 'numeric',
            minute: 'numeric'
        }
    }

    return new Intl.DateTimeFormat('en-US', options).format(date);

}

export default getFormattedDate;