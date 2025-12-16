export const getLastStatus = (item) => {
    const lastStatus = item[item.length - 1]
    return lastStatus
}

export const formatNumber = (num) => {
    if (num === null || num === undefined) return ''
    else if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B'
    else if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    else if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
}

export const countProgress = (val, total) => {
    if (val === null || val === undefined) return 0
    if (total === null || total === undefined) return 0

    // Calculate progress
    return (val * 100) / total
}