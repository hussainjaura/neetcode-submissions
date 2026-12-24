class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        // get a max wall on left and then a max wall on right:
        // so lets do teh left and right bar first and then that way we would get an answer:
        // start with the left loop first:@
        let currentWater = 0;
        let leftMax = [];
        leftMax[0] = height[0]
        for(let i = 1; i<=height.length - 1; i++){
            leftMax[i] = Math.max(leftMax[i - 1], height[i])
        }

        // now we are going to start with the rightMax value:
        let rightMax = [];
        rightMax[height.length - 1] = height[height.length - 1];
        for(let i = height.length - 2; i>=0; i--){
            rightMax[i] = Math.max(rightMax[i + 1], height[i])
        }
        let totalWater = 0;
        // now we got the 2 right and leftmax loops:
        // this is the last loop to get an answer:
        for(let i = 0; i<=height.length - 1; i++){
            currentWater = Math.min(leftMax[i], rightMax[i]) - height[i]
            totalWater += currentWater
        }

        return totalWater
    }
}
