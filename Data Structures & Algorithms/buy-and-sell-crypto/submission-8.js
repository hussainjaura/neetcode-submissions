class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // so we need to solve this problem doing loop we wpuld loop through the array and thn we would get an answer:
        let max = 0;
        let cheapest = Infinity;
        for(let i = 0; i<prices.length; i++){
            let profit = 0;
            
            cheapest = Math.min(prices[i], cheapest)
            profit = prices[i] - cheapest

            // now lets calculate the max profit and compare:
            max = Math.max(profit, max);
        }

        return max
    }
}
