class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        // we would go from left to right first and try to get an answer:
        let leftMax = [];
        leftMax[0] = height[0];
        for(let i = 1; i<height.length; i++){
            leftMax[i] = Math.max(height[i], leftMax[i-1])
        }

        let rightMax = [];
        rightMax[height.length - 1] = height[height.length - 1]
        for(let i = height.length - 2; i >= 0; i--){
            rightMax[i] = Math.max(height[i], rightMax[i + 1])
        }

        let total = 0;
        for(let i = 0; i<height.length;i++){
            total += Math.min(leftMax[i], rightMax[i]) - height[i]
        }

        return total
        
    }
}
