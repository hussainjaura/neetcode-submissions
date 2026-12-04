/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        // so head is current
        // prev is null bs=asically and next will be the next value:
        let curr = head
        let prev = null
        let next;

        // now to determine how long the loop runs for:
        while(curr !== null){
            // lets store next now:
            next = curr.next

            // now to reverse the node:
            curr.next = prev

            // now previous null@:
            prev = curr
            curr = next
        }

        return prev

        
    }
    

}
