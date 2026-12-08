/*

https://app.codility.com/c/run/training4V2SBQ-Z2W/


You are given two non-empty arrays A and B consisting of N integers. Arrays A and B represent N voracious fish in a river, ordered downstream along the flow of the river.

The fish are numbered from 0 to N − 1. If P and Q are two fish  and P < Q, then fish P is initially upstream of fish Q. Initially, each fish has a unique position.

Fish number P is represented by A[P] and B[P]. Array A contains the sizes of the fish. All its elements are unique. Array B contains the directions of the fish. It contains only 0s and/or 1s, where:

0 represents a fish flowing upstream,
1 represents a fish flowing downstream.
If two fish move in opposite directions and there are no other (living) fish between them, they will eventually meet each other. Then only one fish can stay alive − the larger fish eats the smaller one. More precisely, we say that two fish P and Q meet each other when P < Q, B[P] = 1 and B[Q] = 0, and there are no living fish between them. After they meet:

If A[P] > A[Q] then P eats Q, and P will still be flowing downstream,
If A[Q] > A[P] then Q eats P, and Q will still be flowing upstream.
We assume that all the fish are flowing at the same speed. That is, fish moving in the same direction never meet. The goal is to calculate the number of fish that will stay alive.

For example, consider arrays A and B such that:

  A[0] = 4    B[0] = 0
  A[1] = 3    B[1] = 1
  A[2] = 2    B[2] = 0
  A[3] = 1    B[3] = 0
  A[4] = 5    B[4] = 0

content_copy
Initially all the fish are alive and all except fish number 1 are moving upstream. Fish number 1 meets fish number 2 and eats it, then it meets fish number 3 and eats it too. Finally, it meets fish number 4 and is eaten by it. The remaining two fish, number 0 and 4, never meet and therefore stay alive.

Write a function:

function solution(A, B);
content_copy

that, given two non-empty arrays A and B consisting of N integers, returns the number of fish that will stay alive.

For example, given the arrays shown above, the function should return 2, as explained above.

Write an efficient algorithm for the following assumptions:

N is an integer within the range [1..100,000];
each element of array A is an integer within the range [0..1,000,000,000];
each element of array B is an integer that can have one of the following values: 0, 1;
the elements of A are all distinct.


*/


// you can write to stdout for debugging purposes, e.g.
// console.log('this is a debug message');

function solution(A, B) {
    if (A.length === 1) {
        return 1
    }

    let survivors = A.length
    const downstreamStack = []

    for (let i=0; i<A.length; i++) {
        const currentFish = A[i]
        const flowDirection = B[i]

        if (flowDirection == 0) {
            // upstream fish

            // upstream fish fight all the fishes going downstream smaller than them
            // the stack keeps track of the "ordered" statement that the coding challenge includes
            // so that a fish moving upstreams meets the fishes in the correct order (LIFO!)
            while (downstreamStack.length > 0 && downstreamStack.at(-1) < currentFish) {
                downstreamStack.pop()
                survivors -= 1
            }

            // if there is any downstream left after the above while loop, the stack fish is the bigger one now bigger
            if (downstreamStack.length > 0) {
                // keeping count of this fish we just met that was moving upstream being eaten
                survivors -= 1
            }

        } else {
            // downstream fish

            // a fish moving downstream is added on top of the stack, so the next time we meet an upstream fish this is the first one that will fight
            downstreamStack.push(currentFish)
        }

    }

    return survivors;
}





const assert = require('node:assert/strict')

// Original Codility example
assert.equal(solution([4, 3, 2, 1, 5], [0, 1, 0, 0, 0]), 2)

// Single fish, upstream
assert.equal(solution([5], [0]), 1)

// Single fish, downstream
assert.equal(solution([5], [1]), 1)

// All fish going upstream
assert.equal(solution([1, 2, 3, 4], [0, 0, 0, 0]), 4)

// All fish going downstream
assert.equal(solution([1, 2, 3, 4], [1, 1, 1, 1]), 4)

// Two fish moving away from each other
assert.equal(solution([5, 3], [0, 1]), 2)

// Downstream fish wins
assert.equal(solution([5, 3], [1, 0]), 1)

// Upstream fish wins
assert.equal(solution([3, 5], [1, 0]), 1)

// One upstream fish eats all downstream fish
assert.equal(solution([1, 2, 3, 4, 5], [1, 1, 1, 1, 0]), 1)

// One downstream fish eats all upstream fish
assert.equal(solution([5, 4, 3, 2, 1], [1, 0, 0, 0, 0]), 1)

// Upstream fish wins one encounter but loses the next
assert.equal(solution([4, 6, 3, 2, 1, 5], [0, 1, 1, 0, 0, 0]), 2)

// Multiple independent encounters
assert.equal(solution([4, 2, 5, 3], [1, 0, 1, 0]), 2)

// Stack emptied and subsequently repopulated
assert.equal(solution([1, 5, 2, 6], [1, 0, 1, 0]), 2)

// Minimum permitted fish size
assert.equal(solution([0, 1], [1, 0]), 1)

// Maximum permitted fish size
assert.equal(solution([1000000000, 0], [1, 0]), 1)

console.log('All correctness tests passed!')
