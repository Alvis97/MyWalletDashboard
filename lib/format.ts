export function getDateLabel(blocktime? : number | null){
    if(!blocktime) return
    const date = new Date(blocktime * 1000);
    if (date.toDateString() === new Date().toDateString()) return("Today")
    return(date.toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}))    
}

export function shortenAddress(address: string) {
    return `${address.slice(0,5)}...${address.slice(-4)}`;
}