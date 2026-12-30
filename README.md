# Lloyds Codility preparation

## Plan your practice

- Start with the [Coding Challenge Roadmap][roadmap]. It links to 20 LeetCode
  and HackerRank problems across six topics. Try the 10 essential problems
  first, then use the appendix to compare approaches.
- Keep [How to Approach a Coding Challenge][approach] open as you practise.
  This one-page guide takes you from working through a small example by hand
  to improving your solution and testing edge cases.

## Time complexity

Open [`index.html`][complexity] from the `time-complexity visualization page`
folder in your browser. The interactive guide runs offline. For the February
Lloyds Codility assessment, focus on **Part II** to compare growth rates and
**Part IV** to explore the cost of common operations on arrays, maps and sets.

## Key-value store exercises

Build a JavaScript `KVStore` class to track orders in an online shop. Work
through the exercises in order, carrying your code forward each week. The
[JavaScript exercise companion][companion] explains how the tests use your
class and gives hints for each exercise.

| Problem statement | What you'll build | Code |
| --- | --- | --- |
| [Week 2 · Basic store][week2] | Store, look up and delete orders. Count orders by status in O(1) average time. | [Starter and tests][js2] |
| [Week 3 · Single-level transactions][week3] | Group changes into one transaction and commit or undo them together. | [Starter and tests][js3] |
| [Week 4 · Nested transactions][week4] | Roll back the innermost transaction or commit all open transactions at once. | [Starter and tests][js4] |

Read the week's problem statement, then edit `starter.js` in that week's
`JavaScript` folder. Open a terminal in the same folder and run the tests
with Node.js.

```sh
node tests.js starter
```

**Running `node tests.js` on its own checks the supplied `solution.js`.**
Both commands use the cases in `test_cases.json`.

## Codility Fish challenge

Practise stacks with the [Fish challenge][fish]. Read the problem at the top
of the file and try it yourself before scrolling down to the commented
solution. To run its built-in checks with Node.js, use this command from the
repository root.

```sh
node codility-challenges/fish.js
```

[roadmap]: codility%20challenges%20prep%20docs/Coding_Challenge_Roadmap.pdf
[approach]: codility%20challenges%20prep%20docs/How_to_Approach_a_Coding_Challenge.pdf
[complexity]: time-complexity%20visualization%20page/index.html
[companion]: Key-Value%20Store%20exercises%20and%20doc/Key-Value_Store_Exercise_Companion_JS.pdf
[week2]: Key-Value%20Store%20exercises%20and%20doc/week%202%20%28exercise%201%29/The%20Problem%20Statement.pdf
[week3]: Key-Value%20Store%20exercises%20and%20doc/week%203%20%28exercise%202%29/The%20Problem%20Statement.pdf
[week4]: Key-Value%20Store%20exercises%20and%20doc/week%204%20%28exercise%203%29/The%20problem%20Statement.pdf
[js2]: Key-Value%20Store%20exercises%20and%20doc/week%202%20%28exercise%201%29/JavaScript
[js3]: Key-Value%20Store%20exercises%20and%20doc/week%203%20%28exercise%202%29/JavaScript
[js4]: Key-Value%20Store%20exercises%20and%20doc/week%204%20%28exercise%203%29/JavaScript
[fish]: codility-challenges/fish.js
