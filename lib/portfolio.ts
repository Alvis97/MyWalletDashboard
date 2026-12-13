
export function addPrices(assets: any[], prices: any) {
    return assets.map(asset => {
        const priceInfo = prices[asset.mint];
        const price = priceInfo?.usdPrice ?? null;
        const change24h = priceInfo?.priceChange24h ?? null;

        const value = price !== null
        ? asset.amount * price
        : 0;

        return {
            ...asset,
            price,
            change24h,
            value,
        }
    })
}

//For all tokens together
 export function getTotal(assets: any[]) {
     return assets.reduce((sum, asset) => sum + asset.value, 0);
 }

 
export function getChange(assets: any[]) {
  
    const totalNow = getTotal(assets);

    const totalYesterday = assets.reduce((sum, asset) =>{
        const valueYesterday = asset.change24h !== null
        ? asset.value / (1 + asset.change24h / 100)
        : asset.value;
        return sum + valueYesterday;
    }, 0);

    const changeUsd = totalNow - totalYesterday;

    const changePrecent = totalYesterday === 0
    ? 0
    : (changeUsd / totalYesterday) * 100;

    return { usd: changeUsd, percent: changePrecent };
}