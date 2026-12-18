class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let minPrice = Infinity;

        for(let i = 0; i<prices.length; i++){
            // now we wanna compare the prices properly and make sure we return with 
            // max profit possible:
            if(prices[i] < minPrice){
                minPrice = prices[i]
            } else {
                const profit = prices[i] - minPrice
                maxProfit = Math.max(profit, maxProfit)
            }
        }

        return maxProfit
    }
}
