class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // so we need to solve this problem doing loop we wpuld loop through the array and thn we would get an answer:
        let maxProfit = 0;
        let cheapest = prices[0]
        // find the largest number in the array and then subtract it to the smallest one to get the profit:
        for(let i = 0; i<prices.length; i++){
            cheapest = Math.min(cheapest, prices[i])
            let profit = prices[i] - cheapest
            maxProfit = Math.max(profit, maxProfit)
        }


        return maxProfit
    }
}
