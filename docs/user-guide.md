# DSLab user guide

Everything you can do on the [live site](https://its-harsh-here.github.io/dslab/): the
fourteen structures and their operations, playback, examples, files and error messages.

- [The fourteen structures](#the-fourteen-structures)
- [Watching an operation](#watching-an-operation)
- [Reading the drawing](#reading-the-drawing)
- [Playback and keyboard](#playback-and-keyboard)
- [Examples: batch, random and presets](#examples-batch-random-and-presets)
- [Undo, redo, export, import and reset](#undo-redo-export-import-and-reset)
- [Errors and validation](#errors-and-validation)
- [Phone, dark mode and accessibility](#phone-dark-mode-and-accessibility)
- [Limits](#limits)

## The fourteen structures

The site opens on an overview with one card per structure. Choose a structure there or
in the list on the left, or open the site with its name at the end of the URL: `#stack`,
`#queue`, `#deque`, `#list`, `#doublyList`, `#circularList`, `#binaryTree`, `#bst`,
`#avl`, `#redBlack`, `#splay`, `#minHeap`, `#maxHeap` or `#hashTable`. Each
structure keeps its own state, history and undo list while you look at another one.
Values are 32-bit signed integers, and each structure holds at most 200 nodes.

### Stack (linked nodes, `top` pointer)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| push(value) | **Push** | O(1) | a new node is created and linked to the old top, then `top` moves to it |
| pop() | **Pop** | O(1) | `top` moves down, then the old top node is freed |
| peek() | **Peek** | O(1) | the top value is read; nothing changes |
| clear() | **Clear** | O(n) | every node is freed, one at a time |

### Queue (linked nodes, `front` and `rear` pointers)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| enqueue(value) | **Enqueue** | O(1) | the new node is linked after `rear`, and `rear` moves to it |
| dequeue() | **Dequeue** | O(1) | `front` moves on and the old front is freed; `rear` becomes NIL when the queue empties |
| front() | **Front** | O(1) | the front value is read |
| clear() | **Clear** | O(n) | every node is freed |

### Singly linked list (`head` pointer only)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insertAt(index, value) | **Insert at index** | O(i) | `prev` walks i − 1 links, then the new node is linked in (index 0 changes `head`) |
| search(value) | **Search value** | O(n) | `curr` walks from `head` until it finds the value or reaches NIL |
| deleteNode(id) | **Delete selected** (click a node first) | O(n) | `prev` walks to the predecessor, which then bypasses the node |
| reverse() | **Reverse** | O(n) | `prev`, `curr` and `next` flip one link per step, then `head` moves |
| clear() | **Clear** | O(n) | every node is freed |

### Ordinary binary tree (`root`, parent links; you choose every position)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| addRoot(value) | **Add root** | O(1) | only when the tree is empty |
| addChild(parent, side, value) | **Add left child** / **Add right child** (click the parent first) | O(1) | the new node is linked under the selected node |
| deleteSubtree(id) | **Delete selected subtree** | O(k) | the subtree's k nodes are freed in post-order, children first |
| preorder, inorder, postorder | **Pre-order**, **In-order**, **Post-order** | O(n) | the traversal moves node by node, and the output list grows |
| levelorder | **Level-order** | O(n) | the queue's contents are shown at every step |
| clear() | **Clear** | O(n) | every node is freed |

Duplicates are allowed here, as in the linear structures.

### Binary search tree (CLRS)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insert(value) | **Insert** | O(h) | compare and move left or right down to a NIL child, then link the new node |
| delete(value) | **Delete** | O(h) | search, then the leaf, one-child or two-child case (see below) |
| search(value) | **Search** | O(h) | one path from the root, until the value is found or NIL is reached |
| four traversals | **Traverse** row | O(n) | as for the binary tree |
| clear() | **Clear** | O(n) | every node is freed |

For a node with two children, the in-order **successor node** is detached and moved
into place with `transplant`. Its value is never copied, so the node keeps its ID.

h is the height: O(log n) for random input, but n − 1 for sorted input. Duplicates are
rejected.

### AVL tree (heights stored, parent links)

Course conventions: height(NIL) = 0, a leaf has height 1, and balance = height(left) −
height(right). Every node shows `h` and `bf`; a balance of ±2 is marked in amber.

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insert(value) | **Insert** | O(log n) | the BST insert, then a walk up to the root updating heights; at an imbalance, the case (LL, LR, RR or RL) is named and the single or double rotation is shown |
| delete(value) | **Delete** | O(log n) | the BST delete, then the same walk; several rotations can happen on the way up |
| search(value) | **Search** | O(log n) | one path from the root |
| traversals, clear | | O(n) | as for the binary tree |

### Red-black tree (CLRS, one black NIL sentinel)

Red and black nodes carry **R** and **B** badges. Tick **Show NIL leaves** to draw the
black NIL leaves as well.

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insert(value) | **Insert** | O(log n) | the BST insert of a red node, then `insertFixup` |
| delete(value) | **Delete** | O(log n) | the CLRS delete with the successor node, then `deleteFixup` |
| search(value) | **Search** | O(log n) | one path from the root |
| traversals, clear | | O(n) | as for the binary tree |

The fix-up cases, each named in the explanation as it happens (with mirror versions
for the other side):

| Fix-up | Case | What happens |
| --- | --- | --- |
| `insertFixup` | 1: red uncle | recolor, then move up the tree |
| | 2: black uncle, inner child | rotate, turning it into case 3 |
| | 3: black uncle, outer child | recolor and rotate |
| `deleteFixup` (removes the extra black) | 1: red sibling | recolor and rotate, then continue with case 2, 3 or 4 |
| | 2: black sibling with two black children | recolor the sibling, then move the extra black up |
| | 3: black sibling, near child red | rotate, turning it into case 4 |
| | 4: black sibling, far child red | recolor and rotate; the fix-up ends |

Frames in which a property is broken for a moment, during a fix-up, say so: "temporary
violation: black heights differ under 40." The full design is in
[red-black.md](red-black.md); the AVL design is in [avl.md](avl.md).

### Deque (doubly linked nodes, `front` and `rear`)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| pushFront(value), pushBack(value) | **Push front**, **Push back** | O(1) | the new node and the old end are linked to each other in both directions, then the end pointer moves |
| popFront(), popBack() | **Pop front**, **Pop back** | O(1) | the end pointer moves to the neighbour, whose link back is set to NIL; the old end is freed |
| peekFront(), peekBack() | **Peek front**, **Peek back** | O(1) | the value at that end is read |
| clear() | **Clear** | O(n) | every node is freed |

Upper arrows are `next`, lower dotted arrows are `prev`. Because the rear node knows its
`prev`, popping at the rear is O(1); a singly linked queue would have to walk there.

### Doubly linked list (`head` and `tail`)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insertAt(index, value) | **Insert at index** | O(min(i, n − i)) | the walk starts at whichever end is nearer, using `next` from the head or `prev` from the tail |
| deleteNode(id) | **Delete selected** | **O(1)** | no walk: the node's own `prev` and `next` lead to its neighbours, which are linked past it |
| search(value) | **Search value** | O(n) | `curr` walks from `head` |
| reverse() | **Reverse** | O(n) | every node swaps its `prev` and `next`, then `head` and `tail` swap |
| clear() | **Clear** | O(n) | every node is freed |

### Circular list (one pointer, `tail`; drawn as a ring)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insertFront(value), insertBack(value) | **Insert front**, **Insert back** | O(1) | the new node is linked between the tail and the first node; **Insert back** also moves `tail` |
| rotate() | **Rotate** | O(1) | `tail` moves one step round the ring: the first node becomes the last, and no link changes |
| search(value) | **Search value** | O(n) | `curr` goes once round the ring and stops back at the start: there is no NIL |
| deleteNode(id) | **Delete selected** | O(n) | `prev` walks from the tail to the predecessor, which bypasses the node |
| clear() | **Clear** | O(n) | the first node is unlinked and freed until the ring is empty |

### Min-heap and max-heap (a binary heap in an array)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insert(value) | **Insert** | O(log n) | the value goes in the next free slot, then swaps with its parent while it beats it (sift up) |
| extract() | **Extract min** / **Extract max** | O(log n) | the root swaps with the last node and is removed; the node now at the root swaps with its better child until the order holds (sift down) |
| peek() | **Peek** | O(1) | the root is read: no search |
| clear() | **Clear** | O(n) | the last slot is removed until the heap is empty |

The page draws the heap twice from one snapshot: as a tree, and as the array it really is
(slot i has its parent in slot (i − 1) / 2 and its children in 2i + 1 and 2i + 2). A swap
moves two nodes, with their IDs, between slots.

### Splay tree

The BST's operations, and after each one the node it reached is rotated to the root:

| Step | When | Rotations |
| --- | --- | --- |
| zig | the node's parent is the root | one |
| zig-zig | node and parent are both left children, or both right children | the grandparent first, then the parent |
| zig-zag | one is a left child, the other a right child | the parent first, then the grandparent |

Insert, search and delete are amortised O(log n). A search changes the tree, so it can be
undone like any other change; a search that finds nothing still splays the last node on
its path. Nothing but `left`, `right` and `parent` is stored.

### Hash table (separate chaining, 7 buckets)

| Operation | Button | Time | What you see |
| --- | --- | --- | --- |
| insert(value) | **Insert** | O(1) average, O(n) worst | the bucket is computed (value mod 7) and lights up; its chain is checked for the value; the new node is linked at the chain's head |
| delete(value) | **Delete** | O(1) average, O(n) worst | hash, walk the one chain, link past the node, free it |
| search(value) | **Search** | O(1) average, O(n) worst | hash, then walk only that bucket's chain |
| clear() | **Clear** | O(n) | every chain is emptied |

It stores a set: a duplicate is rejected. The bucket count is fixed, so the status line
shows the load factor growing. The full design of these seven structures is in
[new-structures.md](new-structures.md).

## Watching an operation

The workspace has six parts:

| Part | What it shows |
| --- | --- |
| **Structure list** (left) | **Overview** and the fourteen structures, in three groups; the current one is marked |
| **Operations** (top) | the structure's buttons and value boxes; Undo, Redo, Export, Import and Reset; the status line; the Examples box |
| **Drawing** (middle) | the structure at the current step, with pan, zoom and Fit |
| **Player** (below the drawing) | Replay, Step back, Play/Pause, Step forward, Jump to result, Speed and the step slider |
| **Step details** (right) | Explanation, Pseudocode, Selected node, Cost, Text view and Keyboard shortcuts |
| **Operation history** (bottom) | every request sent for this structure, its result and its number of steps |

The right-hand panels show:

- **Explanation**:
  - the frame's sentence from C++, such as "25 < 30, so move to the left child, 20.";
  - the step and event, such as "Step 4 of 11 · visit";
  - for traversals, the output so far, and for level order, the queue (front first);
  - the operation's result or error, once playback reaches it.
- **Pseudocode**: the operation's full listing from the C++ catalog, with the current
  line highlighted and kept in view. It includes the helper procedures the operation
  calls: AVL `fixUp`, `rebalance` and the rotations, and the red-black fix-ups with their
  mirror cases.
- **Selected node**: click a node, or focus it and press Enter. It shows the node as it
  is **at the step on screen**:
  - always its ID and value;
  - in linear structures, its next node and its position;
  - in trees, its left child, right child and parent;
  - in the AVL tree, its height and balance; in the red-black tree, its color; in a heap,
    its array slot; in the hash table, its bucket.

  If the node does not exist at that step, the panel says so.
- **Cost**:
  - the C++ counters at this step ("so far") and for the "whole operation": comparisons,
    nodes visited, links changed, rotations (AVL, red-black, splay) and recolors
    (red-black);
  - the operation's theoretical complexity;
  - the tracing cost (frames and node copies), labelled as not part of the algorithm.
- **Text view of this step**: the structure as text. Linear structures show a chain such
  as "From front, following next: 9 (#2), 27 (#3)…"; trees show a nested list with
  left and right children, colors or heights. Nodes that are not linked at this step are
  listed separately.
- **Keyboard shortcuts**: the list in [Playback and keyboard](#playback-and-keyboard).

The **status line** says "Ready" with a legend for the structure. While an operation is
on screen it says, for example, "Playing insert 20: step 3 of 14. 2 more queued. New
operations wait for the result.", next to a **Jump to result** button. The operation
buttons stay disabled until then, so a fast double click never sends two requests.

The **operation history** lists each request ("insert 25", "insertAt [2] 7", "undo")
with its outcome ("ok: created node #4", the result values or the error code) and how
many steps it recorded. Rejected requests are listed and marked too.

## Reading the drawing

| Mark | Meaning |
| --- | --- |
| `#5` under a node | the node's ID: stable, never reused, independent of the value |
| **TOP**, **FRONT** / **REAR**, **HEAD** / **TAIL**, **ROOT** | the structure's entry pointers |
| `[2]` under a list node | its index from `head` |
| `NULL` after the last node | the end of the chain |
| **L** / **R** on tree edges | left or right child link |
| indigo node or edge | touched by this step |
| indigo label next to a node | one of the algorithm's pointer variables at this step: `curr`, `prev`, `next`, `parent`, `node`, `x`, `y`, `w`… |
| dashed node | not reachable from the entry pointer at this step (see below) |
| `h3 · bf +1` (AVL) | height and balance; amber when the balance is ±2 |
| red or black fill with an **R** or **B** badge | the red-black node's color |
| small `NIL` boxes (optional) | the red-black tree's NIL leaves |
| ring around a node | the selected node |

A node is dashed when it was just created, is being unlinked, or is in the part of a
list that is not reversed yet. It still exists, because the C++ node pool owns it.

Nodes slide between steps. Because they are identified by ID, a rotation looks like the
same nodes moving to new places, and edges follow the moving nodes.

**View controls:**
- drag the empty background to pan;
- use the mouse wheel to zoom at the pointer, or the **−** and **+** buttons;
- **Fit** returns to the automatic view, which keeps the whole operation in frame so
  nothing jumps while it plays.

## Playback and keyboard

| Control | Button | Key |
| --- | --- | --- |
| Play / pause | **Play** / **Pause** | `Space` or `K` |
| One step back / forward | **Step back** / **Step forward** | `←` / `→` |
| First step | the slider | `Home` |
| Jump to the result (also finishes a waiting batch) | **Jump to result** | `End` |
| Replay from the start | **Replay** | `R` |
| Slower / faster (0.5×, 1×, 2×, 4×; 1× = 600 ms per step), for all structures and remembered | **Speed** | `[` / `]` |
| Any step | the slider ("Step 4 of 13") | — |
| Zoom in / out / fit | **+** / **−** / **Fit** | `+` / `-` / `0` |
| Pan | drag | `Shift` + arrows |
| Undo / redo the last operation | **Undo** / **Redo** | `Ctrl+Z` / `Ctrl+Y` (or `Ctrl+Shift+Z`) |
| Show / hide the structure list | the button at the top left | `Ctrl+B` |
| Leave a text box | | `Esc` |
| Show the list of shortcuts | **Keyboard shortcuts** | `?` |

Keys work when the focus is not in a text box. Pausing always lands on one exact frame.
Stepping backwards is instant, because every frame's layout is computed once.

## Examples: batch, random and presets

Open **Examples** above the drawing.

**Batch:** type values separated by commas (`10, 20, 30`) and press the batch button. Its
name depends on the structure: **Push all**, **Enqueue all**, **Push back all**, **Append
all**, **Insert back all** or **Insert all**.

- The values are sent one at a time, in order. Each one plays before the next is sent,
  and each appears in the history.
- A rejected value (a duplicate, or a number outside 32 bits) is logged with its error,
  and the batch continues.
- If any item is not a whole number, nothing is sent.
- The ordinary binary tree has no batch, because you choose each node's position.

**Random:** a seed and a size (1 to 30) build a structure from values 1 to 99.

- The same seed always gives the same structure, so a class can share an example by its
  seed.
- In the ordinary binary tree, each value goes under a random node with a free side.

**Presets** set up a small structure, then play the operation that shows the idea:

| Structure | Presets |
| --- | --- |
| Deque | Push at both ends, then pop at both ends |
| Doubly linked list | Insert near the tail: the walk starts at the tail · Reverse: every node swaps prev and next |
| Circular list | Round robin: rotate three times · A search that goes all the way round |
| Binary search tree | Delete with a deeper successor · Sorted inserts (a degenerate tree) |
| AVL tree | LL: insert 30, 20, then 10 · RR: insert 10, 20, then 30 · LR: insert 30, 10, then 20 · RL: insert 10, 30, then 20 |
| Red-black tree | Insert case 1: red uncle · Insert case 2: inner child · Insert case 3: outer child · Delete case 1: red sibling · Delete case 2: black sibling, black children · Delete case 3: near child red · Delete case 4: far child red |
| Splay tree | Zig-zig: search the deepest value of a spine · Zig-zag: insert between a node and its parent · A repeated search is one comparison · Delete, then splay the parent |
| Min-heap, max-heap | Every insert sifts up to the root · Extract the smallest (or largest): the last node sifts down · Heap sort: extract until empty |
| Hash table | Collisions: three values in one bucket · Search looks at one chain only · Delete from the middle of a chain |

## Undo, redo, export, import and reset

- **Undo** and **Redo** (the buttons, or `Ctrl+Z` and `Ctrl+Y`) restore the structure
  **exactly**:
  - node IDs and the next-ID counter included: undo an insert, insert again, and the new
    node gets the same ID;
  - they are played as steps themselves ("Undo insert 25 on the AVL tree.");
  - each structure keeps up to 50 steps, undo and redo together;
  - a new operation after an undo clears the redo list;
  - the buttons show how many steps are available.
- **Export** saves the structure as `dslab-<structure>.json`. It is a versioned document
  (`"format": "dslab-structure"`, `"formatVersion": 1`) with every node's ID, value,
  links, heights or colors, and the ID counter.
- **Import…** loads such a file (up to 1 MiB). C++ checks everything before changing
  anything:
  - valid JSON, the format and version, the right structure, and exactly the right
    fields with the right types;
  - unique IDs, and links that point at real nodes;
  - one chain or one tree, with consistent parent links;
  - the BST order, every AVL height and balance, and all five red-black properties;
  - the ID counter.

  A file that breaks any rule changes nothing, and the error names the first broken rule
  ("Node 4 has balance 2, but an AVL tree allows only −1, 0 or +1."). A successful
  import can be undone.
- **Reset** stops any playback, clears the structure (which can be undone) and empties
  the history list.

## Errors and validation

The page only checks that a box holds a whole number. Every other rule is checked in
C++, and a rejected operation changes nothing: no node, no link and no ID is used up.
Errors are played as steps ending in a "reject" frame, with a sentence such as "Cannot
pop: the stack is empty."

| Code | When |
| --- | --- |
| `EMPTY_STRUCTURE` | pop, peek, dequeue or front on an empty structure |
| `CAPACITY_EXCEEDED` | creating a 201st node |
| `INDEX_OUT_OF_RANGE` | `insertAt` with an index outside 0…n |
| `NODE_NOT_FOUND` | the selected node no longer exists |
| `ROOT_EXISTS`, `CHILD_EXISTS` | adding a root to a non-empty tree, or a child where one exists |
| `DUPLICATE_VALUE` | inserting a value already in a BST, AVL, red-black or splay tree, or a hash table |
| `VALUE_NOT_FOUND` | deleting a value that is not in the tree |
| `NOTHING_TO_UNDO`, `NOTHING_TO_REDO` | undo or redo with an empty list |
| `IMPORT_INVALID` | an import file that breaks any rule above |
| `VALUE_OUT_OF_RANGE` | a number outside the 32-bit range |
| `ID_EXHAUSTED` | no node IDs left (only reachable by importing a file with huge IDs) |

A search that finds nothing is not an error: it reports "not found". The full list,
including the protocol errors, is in
[operation-contract.md](operation-contract.md).

## Phone, dark mode and accessibility

- **Phone and narrow windows** (below 900 px): the parts stack vertically, the Examples
  box starts closed, and nothing scrolls sideways (the tests check this at 390 px).
- **Light and dark:** the site opens in the light theme. The **Dark mode** button at
  the top right switches to dark (press it again for light); on phones it is just a moon
  icon. Your choice is remembered in this browser for the next visit.
- **Reduced motion:** with the system's reduced-motion setting on, nodes do not slide,
  but operations still play step by step.
- **Screen readers and keyboard:**
  - every control has a label;
  - the explanation is an `aria-live` region, so each step's sentence is read out;
  - nodes are focusable buttons named "Node #3 holding 20" (with the color in the
    red-black tree);
  - the pseudocode marks the current line;
  - everything can be done from the keyboard, with a visible focus outline.
- **A tab icon:** a small binary tree, shown in the browser tab and as the home-screen
  icon on phones.
- If the engine cannot load, the page says **DSLab could not start**. **Technical
  details** names the file, the exact URL and the cause (for example HTTP 404).
- With JavaScript turned off, the page says that DSLab needs it.

## Limits

- Each structure holds at most 200 nodes, and values are 32-bit signed integers. Large
  trees get small on screen: zoom and pan to read them.
- Duplicates are rejected in the BST, AVL, red-black and splay trees and in the hash
  table. They are allowed in the linear structures, both heaps and the ordinary binary
  tree.
- One operation plays at a time. A new one waits until the one on screen reaches its
  result.
- Structures are not saved between visits: reloading starts empty. Use **Export** to keep
  one. Only the theme, the playback speed and whether the structure list is hidden are
  remembered, in your browser.
- Undo and redo keep 50 steps per structure, and the operation history shows the last 100
  requests.
- The site is in English only.
