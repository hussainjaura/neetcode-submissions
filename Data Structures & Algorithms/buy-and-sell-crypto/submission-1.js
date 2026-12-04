class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = Infinity;   // cheapest price seen so far
        let maxProfit = 0;

        for (let i = 0; i < prices.length; i++) {
            // 1. if prices[i] is lower than minPrice, update minPrice
            if(prices[i] < minPrice){
                minPrice = prices[i]
            }
            // 2. otherwise, profit if sold today = prices[i] - minPrice
            let profit = prices[i] - minPrice
            //    update maxProfit if that's bigger
            maxProfit = Math.max(maxProfit, profit)
        }

        return maxProfit;
    }
}
