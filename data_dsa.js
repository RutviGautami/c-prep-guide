window.PREP_DSA = [
  { id:"D1", source:"DSA", num:1, day:3, category:"Linked List", title:"Sort Singly Linked List",
    statement:"Sort numbers in ascending order in a singly linked list.",
    sample:"O(n log n) Merge Sort on LL",
    approach:"Split with slow/fast pointers, recursively sort both halves, merge in O(1) extra space.",
    code:`typedef struct Node { int data; struct Node *next; } Node;
Node* mergeSorted(Node *a, Node *b) {
    Node dummy = {0, 0}, *tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}
Node* sortList(Node *head) {
    if (!head || !head->next) return head;
    Node *slow = head, *fast = head->next;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    Node *mid = slow->next; slow->next = 0;
    return mergeSorted(sortList(head), sortList(mid));
}` },
  { id:"D2", source:"DSA", num:2, day:3, category:"Linked List", title:"Insert into Sorted Singly Linked List",
    statement:"Insert a new node into an already sorted singly linked list maintaining sorted order.",
    sample:"1->3->5, val=4 -> 1->3->4->5",
    approach:"Handle empty or val <= head->data first; otherwise walk until cur->next->data >= val.",
    code:`Node* insertSorted(Node *head, Node *n) {
    if (!head || n->data <= head->data) { n->next = head; return n; }
    Node *cur = head;
    while (cur->next && cur->next->data < n->data) cur = cur->next;
    n->next = cur->next;
    cur->next = n;
    return head;
}` },
  { id:"D3", source:"DSA", num:3, day:3, category:"Linked List", title:"Demerge Doubly Linked List (Odd & Even)",
    statement:"Split a doubly linked list into two lists: odd numbers and even numbers.",
    sample:"1<->2<->3<->4 -> Odd: 1<->3, Even: 2<->4",
    approach:"Walk cur, save nxt = cur->next, clear links, append to odd or even tail.",
    code:`typedef struct DNode { int data; struct DNode *prev, *next; } DNode;
void demerge(DNode *head, DNode **oddH, DNode **evenH) {
    DNode *oT = 0, *eT = 0; *oddH = 0; *evenH = 0;
    while (head) {
        DNode *nxt = head->next;
        head->prev = head->next = 0;
        if (head->data & 1) {
            if (!*oddH) *oddH = oT = head;
            else { oT->next = head; head->prev = oT; oT = head; }
        } else {
            if (!*evenH) *evenH = eT = head;
            else { eT->next = head; head->prev = eT; eT = head; }
        }
        head = nxt;
    }
}` },
  { id:"D4", source:"DSA", num:4, day:3, category:"Linked List", title:"Add Two Numbers (Reverse Lists)",
    statement:"Add two non-negative numbers stored in reverse digit order in linked lists.",
    sample:"[2,4,3] + [5,6,4] -> [7,0,8]",
    approach:"Dummy node + carry; iterate while (l1 || l2 || carry) using static pool nodes.",
    code:`Node pool[10000]; int pIdx = 0;
Node* newNode(int v) { Node *n = &pool[pIdx++]; n->data = v; n->next = 0; return n; }
Node* addTwoNumbers(Node *l1, Node *l2) {
    Node dummy = {0, 0}, *tail = &dummy;
    int carry = 0;
    while (l1 || l2 || carry) {
        int s = carry + (l1 ? l1->data : 0) + (l2 ? l2->data : 0);
        carry = s / 10;
        tail->next = newNode(s % 10);
        tail = tail->next;
        if (l1) l1 = l1->next;
        if (l2) l2 = l2->next;
    }
    return dummy.next;
}` },
  { id:"D5", source:"DSA", num:5, day:3, category:"Stack & Queue", title:"Evaluate Prefix Expression",
    statement:"Evaluate a given prefix expression using a stack.",
    sample:"+*234 -> 10",
    approach:"Scan right-to-left! Push numbers; on operator, pop a then b, push (a op b).",
    code:`int evalPrefix(const char *s) {
    int n = 0; while (s[n]) n++;
    int st[1000], top = -1;
    for (int i = n - 1; i >= 0; i--) {
        if (s[i] >= '0' && s[i] <= '9') st[++top] = s[i] - '0';
        else if (s[i] != ' ') {
            int a = st[top--], b = st[top--];
            if (s[i] == '+') st[++top] = a + b;
            else if (s[i] == '-') st[++top] = a - b;
            else if (s[i] == '*') st[++top] = a * b;
            else if (s[i] == '/') st[++top] = a / b;
        }
    }
    return st[top];
}` },
  { id:"D6", source:"DSA", num:6, day:3, category:"Stack & Queue", title:"Infix to Postfix Conversion",
    statement:"Convert an infix expression into postfix expression using a stack.",
    sample:"a+b*c -> abc*+",
    approach:"Check precedence (^ right-assoc, */, +-); pop higher/equal precedence before pushing operator.",
    code:`#include <stdio.h>
int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}
void infixToPostfix(const char *s) {
    char st[1000]; int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) putchar(c);
        else if (c == '(') st[++top] = c;
        else if (c == ')') {
            while (top >= 0 && st[top] != '(') putchar(st[top--]);
            if (top >= 0) top--;
        } else {
            while (top >= 0 && (prec(st[top]) > prec(c) || (prec(st[top]) == prec(c) && c != '^')))
                putchar(st[top--]);
            st[++top] = c;
        }
    }
    while (top >= 0) putchar(st[top--]);
}` },
  { id:"D7", source:"DSA", num:7, day:3, category:"Stack & Queue", title:"Implement Stack Using Queues",
    statement:"Implement LIFO stack operations using FIFO queues.",
    sample:"push, pop, top, empty",
    approach:"On push(x): enqueue x to q2, move all from q1 to q2, swap q1 & q2. Pop is O(1).",
    code:`typedef struct { int a[1000], f, r; } Q;
void enq(Q *q, int x) { q->a[q->r++] = x; }
int deq(Q *q) { return q->a[q->f++]; }
Q q1 = {.f=0,.r=0}, q2 = {.f=0,.r=0};
void stPush(int x) {
    enq(&q2, x);
    while (q1.f < q1.r) enq(&q2, deq(&q1));
    Q t = q1; q1 = q2; q2 = t;
    q2.f = q2.r = 0;
}
int stPop() { return deq(&q1); }` },
  { id:"D8", source:"DSA", num:8, day:3, category:"Stack & Queue", title:"Implement Queue Using Stacks",
    statement:"Implement FIFO queue operations using two LIFO stacks.",
    sample:"enqueue, dequeue, peek, empty",
    approach:"Push to inStack; on dequeue, if outStack empty, pour inStack into outStack. Amortized O(1).",
    code:`int inS[1000], outS[1000], inTop = -1, outTop = -1;
void enqueue(int x) { inS[++inTop] = x; }
int dequeue() {
    if (outTop < 0) {
        while (inTop >= 0) outS[++outTop] = inS[inTop--];
    }
    return (outTop >= 0) ? outS[outTop--] : -1;
}` },
  { id:"D9", source:"DSA", num:9, day:3, category:"Stack & Queue", title:"Evaluate Expression String",
    statement:"Read an expression string s from user and return its evaluated value.",
    sample:"(10+2)*3 -> 36",
    approach:"Two-stack infix evaluator (vals[] and ops[]) handling multi-digit numbers and parentheses.",
    code:`long long apply(long long a, long long b, char op) {
    if (op == '+') return a + b;
    if (op == '-') return a - b;
    if (op == '*') return a * b;
    return a / b;
}
int pr(char op) { return (op == '+' || op == '-') ? 1 : ((op == '*' || op == '/') ? 2 : 0); }
long long evalExpr(const char *s) {
    long long vals[500]; char ops[500]; int vt = -1, ot = -1;
    for (int i = 0; s[i]; i++) {
        if (s[i] == ' ') continue;
        if (s[i] == '(') ops[++ot] = '(';
        else if (s[i] >= '0' && s[i] <= '9') {
            long long v = 0;
            while (s[i] >= '0' && s[i] <= '9') { v = v * 10 + (s[i] - '0'); i++; }
            i--; vals[++vt] = v;
        } else if (s[i] == ')') {
            while (ot >= 0 && ops[ot] != '(') {
                long long b = vals[vt--], a = vals[vt--];
                vals[++vt] = apply(a, b, ops[ot--]);
            }
            if (ot >= 0) ot--;
        } else {
            while (ot >= 0 && pr(ops[ot]) >= pr(s[i])) {
                long long b = vals[vt--], a = vals[vt--];
                vals[++vt] = apply(a, b, ops[ot--]);
            }
            ops[++ot] = s[i];
        }
    }
    while (ot >= 0) {
        long long b = vals[vt--], a = vals[vt--];
        vals[++vt] = apply(a, b, ops[ot--]);
    }
    return vals[vt];
}` },
  { id:"D10", source:"DSA", num:10, day:3, category:"Trees & BST", title:"Print Leaf Nodes of BST",
    statement:"Print all leaf nodes of a Binary Search Tree.",
    sample:"left == NULL && right == NULL",
    approach:"Recursive traversal; print node->val when both children are NULL.",
    code:`#include <stdio.h>
typedef struct TreeNode { int val; struct TreeNode *left, *right; } TreeNode;
void printLeaves(TreeNode *root) {
    if (!root) return;
    if (!root->left && !root->right) { printf("%d ", root->val); return; }
    printLeaves(root->left);
    printLeaves(root->right);
}` },
  { id:"D11", source:"DSA", num:11, day:3, category:"Trees & BST", title:"2nd Minimum Value in BST",
    statement:"Find the 2nd minimum value in a given BST.",
    sample:"Inorder traversal -> 2nd element",
    approach:"Run inorder traversal with a counter; stop as soon as cnt == 2.",
    code:`void secondMinBST(TreeNode *root, int *cnt, int *ans) {
    if (!root || *cnt >= 2) return;
    secondMinBST(root->left, cnt, ans);
    (*cnt)++;
    if (*cnt == 2) { *ans = root->val; return; }
    secondMinBST(root->right, cnt, ans);
}` },
  { id:"D12", source:"DSA", num:12, day:3, category:"Trees & BST", title:"Find Mode(s) in BST",
    statement:"Return all most frequently occurring elements in a BST with duplicates.",
    sample:"[1,null,2,2] -> [2]",
    approach:"Inorder traversal gives sorted order: track prev, curCount, maxCount, and reset/append modes[].",
    code:`int prevVal, curCnt = 0, maxCnt = 0, modes[1000], modeN = 0, hasPrev = 0;
void inorderModes(TreeNode *r) {
    if (!r) return;
    inorderModes(r->left);
    if (hasPrev && r->val == prevVal) curCnt++;
    else { curCnt = 1; prevVal = r->val; hasPrev = 1; }
    if (curCnt > maxCnt) { maxCnt = curCnt; modeN = 0; modes[modeN++] = r->val; }
    else if (curCnt == maxCnt) { modes[modeN++] = r->val; }
    inorderModes(r->right);
}` },
  { id:"D13", source:"DSA", num:13, day:3, category:"Trees & BST", title:"BST Generate, Insert & Delete",
    statement:"Build a BST from user inputs and perform insert and delete operations.",
    sample:"3 delete cases: 0, 1, 2 children",
    approach:"For 2-child delete, replace with inorder successor (min of right subtree) and delete successor.",
    code:`TreeNode tPool[1000]; int tp = 0;
TreeNode* newT(int v) { TreeNode *n = &tPool[tp++]; n->val = v; n->left = n->right = 0; return n; }
TreeNode* insertBST(TreeNode *r, int v) {
    if (!r) return newT(v);
    if (v < r->val) r->left = insertBST(r->left, v);
    else if (v > r->val) r->right = insertBST(r->right, v);
    return r;
}
TreeNode* deleteBST(TreeNode *r, int k) {
    if (!r) return 0;
    if (k < r->val) r->left = deleteBST(r->left, k);
    else if (k > r->val) r->right = deleteBST(r->right, k);
    else {
        if (!r->left) return r->right;
        if (!r->right) return r->left;
        TreeNode *s = r->right; while (s->left) s = s->left;
        r->val = s->val;
        r->right = deleteBST(r->right, s->val);
    }
    return r;
}` },
  { id:"D14", source:"DSA", num:14, day:3, category:"Trees & BST", title:"Inorder, Preorder & Postorder Traversals",
    statement:"Perform all three DFS traversals on a BST.",
    sample:"L-Root-R, Root-L-R, L-R-Root",
    approach:"Three standard recursive functions.",
    code:`#include <stdio.h>
void inorder(TreeNode *r)   { if (!r) return; inorder(r->left); printf("%d ", r->val); inorder(r->right); }
void preorder(TreeNode *r)  { if (!r) return; printf("%d ", r->val); preorder(r->left); preorder(r->right); }
void postorder(TreeNode *r) { if (!r) return; postorder(r->left); postorder(r->right); printf("%d ", r->val); }` },
  { id:"D15", source:"DSA", num:15, day:3, category:"Trees & BST", title:"Invert Binary Tree",
    statement:"Mirror/invert a binary tree.",
    sample:"[4,2,7,1,3,6,9] -> [4,7,2,9,6,3,1]",
    approach:"Swap left and right pointers recursively.",
    code:`TreeNode* invertTree(TreeNode *root) {
    if (!root) return 0;
    TreeNode *t = root->left;
    root->left = invertTree(root->right);
    root->right = invertTree(t);
    return root;
}` },
  { id:"D16", source:"DSA", num:16, day:3, category:"Trees & BST", title:"Sorted Linked List to Height-Balanced BST",
    statement:"Convert an ascending singly linked list to a height-balanced BST.",
    sample:"[-10,-3,0,5,9] -> [0,-3,9,-10,null,5]",
    approach:"Build left n/2 nodes, consume *headRef for root, build right n - n/2 - 1 nodes in O(n).",
    code:`TreeNode* sortedListToBST(Node **headRef, int n) {
    if (n <= 0) return 0;
    TreeNode *left = sortedListToBST(headRef, n / 2);
    TreeNode *root = newT((*headRef)->data);
    *headRef = (*headRef)->next;
    root->left = left;
    root->right = sortedListToBST(headRef, n - n / 2 - 1);
    return root;
}` },
  { id:"D17", source:"DSA", num:17, day:3, category:"Trees & BST", title:"Build Binary Tree from Inorder & Postorder",
    statement:"Construct a binary tree from given inorder and postorder traversal arrays.",
    sample:"postIdx goes n-1 -> 0",
    approach:"Pick root from postorder[*pIdx]--, find in inorder, build RIGHT subtree before LEFT subtree!",
    code:`TreeNode* buildTree(int in[], int post[], int inL, int inR, int *pIdx) {
    if (inL > inR) return 0;
    int val = post[(*pIdx)--];
    TreeNode *root = newT(val);
    int mid = inL;
    while (mid <= inR && in[mid] != val) mid++;
    root->right = buildTree(in, post, mid + 1, inR, pIdx);
    root->left = buildTree(in, post, inL, mid - 1, pIdx);
    return root;
}` },
  { id:"D18", source:"DSA", num:18, day:4, category:"Graphs", title:"Graph BFS Traversal",
    statement:"Implement Breadth-First Search traversal on a graph.",
    sample:"Queue-based level traversal",
    approach:"Array queue front/rear + visited[] array over adjacency matrix.",
    code:`#include <stdio.h>
void bfs(int adj[][100], int V, int src) {
    int vis[100] = {0}, q[100], f = 0, r = 0;
    vis[src] = 1; q[r++] = src;
    while (f < r) {
        int u = q[f++];
        printf("%d ", u);
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && !vis[v]) { vis[v] = 1; q[r++] = v; }
        }
    }
}` },
  { id:"D19", source:"DSA", num:19, day:4, category:"Graphs", title:"Graph DFS Traversal",
    statement:"Implement Depth-First Search traversal on a graph.",
    sample:"Recursive DFS",
    approach:"Mark vis[u]=1, print u, recurse on unvisited neighbors.",
    code:`#include <stdio.h>
void dfs(int adj[][100], int V, int u, int vis[]) {
    vis[u] = 1;
    printf("%d ", u);
    for (int v = 0; v < V; v++) {
        if (adj[u][v] && !vis[v]) dfs(adj, V, v, vis);
    }
}` },
  { id:"D20", source:"DSA", num:20, day:4, category:"Graphs", title:"Degree of Each Vertex in Directed Graph",
    statement:"Read directed edges (terminated by -1) and count degrees of each vertex.",
    sample:"1 2 -> out[1]++, in[2]++",
    approach:"Loop reading u, v until u == -1; print in-degree and out-degree.",
    code:`#include <stdio.h>
int main() {
    int n, inD[100] = {0}, outD[100] = {0}, u, v;
    scanf("%d", &n);
    while (scanf("%d", &u) == 1 && u != -1) {
        scanf("%d", &v);
        outD[u]++; inD[v]++;
    }
    for (int i = 0; i < n; i++) printf("V%d: in=%d out=%d\\n", i, inD[i], outD[i]);
    return 0;
}` },
  { id:"D21", source:"DSA", num:21, day:4, category:"Graphs", title:"Dijkstra's Shortest Path",
    statement:"Find single-source shortest paths using Dijkstra's algorithm.",
    sample:"O(V^2) array scan in pure C",
    approach:"Pick unvisited u with min dist[u], relax all edges u->v where dist[u] + w < dist[v].",
    code:`#define INF 1000000000
void dijkstra(int w[][100], int V, int src, int dist[]) {
    int vis[100] = {0};
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[src] = 0;
    for (int step = 0; step < V; step++) {
        int u = -1;
        for (int i = 0; i < V; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INF) break;
        vis[u] = 1;
        for (int v = 0; v < V; v++)
            if (w[u][v] > 0 && dist[u] + w[u][v] < dist[v])
                dist[v] = dist[u] + w[u][v];
    }
}` },
  { id:"D22", source:"DSA", num:22, day:4, category:"Graphs", title:"Kruskal's MST",
    statement:"Find Minimum Spanning Tree using Kruskal's algorithm.",
    sample:"Sort edges + Union-Find DSU",
    approach:"Sort Edge structs manually by weight, merge components with path-compressed DSU.",
    code:`typedef struct { int u, v, w; } Edge;
int par[1000];
int find(int x) { return par[x] == x ? x : (par[x] = find(par[x])); }
int kruskal(Edge e[], int E, int V) {
    for (int i = 0; i < V; i++) par[i] = i;
    for (int i = 0; i < E - 1; i++)
        for (int j = 0; j < E - 1 - i; j++)
            if (e[j].w > e[j + 1].w) { Edge t = e[j]; e[j] = e[j + 1]; e[j + 1] = t; }
    int cost = 0;
    for (int i = 0; i < E; i++) {
        int a = find(e[i].u), b = find(e[i].v);
        if (a != b) { par[a] = b; cost += e[i].w; }
    }
    return cost;
}` },
  { id:"D23", source:"DSA", num:23, day:4, category:"Graphs", title:"Prim's MST",
    statement:"Find Minimum Spanning Tree using Prim's algorithm.",
    sample:"Greedy min-key vertex expansion",
    approach:"Maintain key[V], mstSet[V]; pick min key vertex and update neighbors.",
    code:`#define INF 1000000000
int primMST(int g[][100], int V) {
    int key[100], mst[100] = {0}, total = 0;
    for (int i = 0; i < V; i++) key[i] = INF;
    key[0] = 0;
    for (int cnt = 0; cnt < V; cnt++) {
        int u = -1;
        for (int i = 0; i < V; i++) if (!mst[i] && (u == -1 || key[i] < key[u])) u = i;
        mst[u] = 1; total += key[u];
        for (int v = 0; v < V; v++)
            if (g[u][v] > 0 && !mst[v] && g[u][v] < key[v]) key[v] = g[u][v];
    }
    return total;
}` },
  { id:"D24", source:"DSA", num:24, day:4, category:"Graphs", title:"Longest Cycle in Directed Functional Graph",
    statement:"Each node 0..n-1 has <= 1 outgoing edge edges[i]. Return length of longest cycle (-1 if none).",
    sample:"O(n) time with timestamp array",
    approach:"Track global timestamp seenAt[u]. If traversal hits seenAt[u] >= startTime, cycle = timer - seenAt[u].",
    code:`int longestCycle(int edges[], int n) {
    int seenAt[10000] = {0}, timer = 1, ans = -1;
    for (int i = 0; i < n; i++) {
        if (seenAt[i]) continue;
        int start = timer, u = i;
        while (u != -1 && !seenAt[u]) { seenAt[u] = timer++; u = edges[u]; }
        if (u != -1 && seenAt[u] >= start) {
            int len = timer - seenAt[u];
            if (len > ans) ans = len;
        }
    }
    return ans;
}` },
  { id:"D25", source:"DSA", num:25, day:4, category:"Graphs", title:"Floyd-Warshall All-Pairs Shortest Path",
    statement:"Compute shortest paths between all pairs of vertices.",
    sample:"3 nested loops k, i, j",
    approach:"dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) guarding against INF overflow.",
    code:`#define INF 1000000000
void floydWarshall(int dist[][100], int V) {
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (dist[i][k] < INF && dist[k][j] < INF && dist[i][k] + dist[k][j] < dist[i][j])
                    dist[i][j] = dist[i][k] + dist[k][j];
}` },
  { id:"D26", source:"DSA", num:26, day:4, category:"Greedy", title:"Course Schedule III",
    statement:"Given [duration, lastDay], find maximum number of non-overlapping courses you can take starting day 1.",
    sample:"[[100,200],[200,1300],[1000,1250],[2000,3200]] -> 3",
    approach:"Sort ascending by lastDay manually. Add dur into a manual max-heap; if totalTime > lastDay, pop max duration.",
    code:`typedef struct { int dur, end; } Course;
int scheduleCourse(Course c[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (c[j].end > c[j + 1].end) { Course t = c[j]; c[j] = c[j + 1]; c[j + 1] = t; }
    int heap[1000], hSz = 0, time = 0;
    for (int i = 0; i < n; i++) {
        time += c[i].dur;
        int cur = hSz++; heap[cur] = c[i].dur;
        while (cur > 0 && heap[(cur - 1) / 2] < heap[cur]) {
            int t = heap[cur]; heap[cur] = heap[(cur - 1) / 2]; heap[(cur - 1) / 2] = t;
            cur = (cur - 1) / 2;
        }
        if (time > c[i].end) {
            time -= heap[0];
            heap[0] = heap[--hSz];
            int idx = 0;
            while (1) {
                int mx = idx, l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < hSz && heap[l] > heap[mx]) mx = l;
                if (r < hSz && heap[r] > heap[mx]) mx = r;
                if (mx == idx) break;
                int t = heap[idx]; heap[idx] = heap[mx]; heap[mx] = t; idx = mx;
            }
        }
    }
    return hSz;
}` },
  { id:"D27", source:"DSA", num:27, day:4, category:"Greedy", title:"Fractional Knapsack",
    statement:"Given n=7, M=15, profits and weights, find optimal fractional knapsack solution.",
    sample:"Sort by profit/weight descending",
    approach:"Compare p1 * w2 > p2 * w1 to avoid float inaccuracy while sorting; greedily fill capacity M.",
    code:`double fractionalKnapsack(int p[], int w[], int n, int M) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if ((long long)p[j] * w[j + 1] < (long long)p[j + 1] * w[j]) {
                int tp = p[j]; p[j] = p[j + 1]; p[j + 1] = tp;
                int tw = w[j]; w[j] = w[j + 1]; w[j + 1] = tw;
            }
    double ans = 0.0;
    for (int i = 0; i < n && M > 0; i++) {
        if (w[i] <= M) { ans += p[i]; M -= w[i]; }
        else { ans += (double)p[i] * M / w[i]; M = 0; }
    }
    return ans;
}` },
  { id:"D28", source:"DSA", num:28, day:4, category:"Dynamic Programming", title:"0/1 Knapsack (DP)",
    statement:"Solve 0/1 Knapsack using dynamic programming.",
    sample:"1D dp[W+1] backward loop",
    approach:"For each item, loop w from W down to wt[i]: dp[w] = max(dp[w], val[i] + dp[w - wt[i]]).",
    code:`int knapsack01(int val[], int wt[], int n, int W) {
    int dp[1001] = {0};
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) {
            int cand = val[i] + dp[w - wt[i]];
            if (cand > dp[w]) dp[w] = cand;
        }
    }
    return dp[W];
}` },
  { id:"D29", source:"DSA", num:29, day:4, category:"Dynamic Programming", title:"Super Washing Machines & Remove Boxes",
    statement:"(a) Super Washing Machines: min moves to equalize dresses. (b) Remove Boxes: max points removing k same-color boxes for k*k.",
    sample:"[1,0,5] -> 3 | [1,3,2,2,2,3,4,3,1] -> 23",
    approach:"(a) Prefix imbalance max(|bal|, m[i]-avg). (b) 3D Interval DP memo[l][r][k].",
    code:`int findMinMoves(int m[], int n) {
    int tot = 0; for (int i = 0; i < n; i++) tot += m[i];
    if (tot % n != 0) return -1;
    int avg = tot / n, bal = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        int diff = m[i] - avg;
        bal += diff;
        int ab = bal < 0 ? -bal : bal;
        if (ab > ans) ans = ab;
        if (diff > ans) ans = diff;
    }
    return ans;
}` },
  { id:"D30", source:"DSA", num:30, day:4, category:"Dynamic Programming", title:"Climbing Stairs",
    statement:"Count distinct ways to climb n stairs taking 1 or 2 steps at a time.",
    sample:"n=4 -> 5",
    approach:"Fibonacci DP in O(n) time, O(1) space (`a, b -> a + b`).",
    code:`int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}` },
  { id:"D31", source:"DSA", num:31, day:4, category:"Dynamic Programming", title:"Perfect Squares",
    statement:"Return the least number of perfect square numbers that sum to n.",
    sample:"n=12 -> 3 (4+4+4) | n=13 -> 2 (4+9)",
    approach:"dp[i] = min(dp[i], 1 + dp[i - j*j]) for all j*j <= i.",
    code:`int numSquares(int n) {
    int dp[10001];
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        dp[i] = i;
        for (int j = 1; j * j <= i; j++) {
            if (1 + dp[i - j * j] < dp[i]) dp[i] = 1 + dp[i - j * j];
        }
    }
    return dp[n];
}` },
  { id:"D32", source:"DSA", num:32, day:4, category:"Dynamic Programming", title:"Target Sum (+/- Expressions)",
    statement:"Count ways to assign '+' or '-' before each number in nums[] to reach target.",
    sample:"[1,1,1,1,1], target=3 -> 5",
    approach:"Reduces to subset sum count for S = (total + target) / 2.",
    code:`int findTargetSumWays(int nums[], int n, int target) {
    int tot = 0; for (int i = 0; i < n; i++) tot += nums[i];
    if (target > tot || target < -tot || (tot + target) % 2 != 0) return 0;
    int S = (tot + target) / 2, dp[2001] = {0};
    dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = S; s >= nums[i]; s--) dp[s] += dp[s - nums[i]];
    return dp[S];
}` },
  { id:"D33", source:"DSA", num:33, day:4, category:"Dynamic Programming", title:"Trapping Rain Water",
    statement:"Compute trapped rainwater between bars of width 1.",
    sample:"[0,1,0,2,1,0,1,3,2,1,2,1] -> 6",
    approach:"Two pointers (l, r) with lMax, rMax in O(n) time and O(1) space.",
    code:`int trap(int h[], int n) {
    int l = 0, r = n - 1, lMax = 0, rMax = 0, ans = 0;
    while (l < r) {
        if (h[l] <= h[r]) {
            if (h[l] >= lMax) lMax = h[l]; else ans += lMax - h[l];
            l++;
        } else {
            if (h[r] >= rMax) rMax = h[r]; else ans += rMax - h[r];
            r--;
        }
    }
    return ans;
}` },
  { id:"D34", source:"DSA", num:34, day:4, category:"Backtracking", title:"All Permutations",
    statement:"Return all possible permutations of an array of distinct integers.",
    sample:"[1,2,3] -> 6 permutations",
    approach:"Swap nums[idx] with nums[i] (i = idx..n-1), recurse idx+1, swap back.",
    code:`#include <stdio.h>
void permute(int a[], int idx, int n) {
    if (idx == n) {
        for (int i = 0; i < n; i++) printf("%d ", a[i]);
        printf("\\n"); return;
    }
    for (int i = idx; i < n; i++) {
        int t = a[idx]; a[idx] = a[i]; a[i] = t;
        permute(a, idx + 1, n);
        t = a[idx]; a[idx] = a[i]; a[i] = t;
    }
}` },
  { id:"D35", source:"DSA", num:35, day:4, category:"Advanced DS", title:"Sliding Window Maximum",
    statement:"Given window size k, return max of each sliding window from left to right.",
    sample:"[1,3,-1,-3,5,3,6,7], k=3 -> [3,3,5,5,6,7]",
    approach:"Monotonic decreasing deque (array of indices) in O(n) time.",
    code:`#include <stdio.h>
void maxSlidingWindow(int a[], int n, int k) {
    int dq[10000], f = 0, b = -1;
    for (int i = 0; i < n; i++) {
        while (f <= b && dq[f] <= i - k) f++;
        while (f <= b && a[dq[b]] <= a[i]) b--;
        dq[++b] = i;
        if (i >= k - 1) printf("%d ", a[dq[f]]);
    }
}` },
  { id:"D36", source:"DSA", num:36, day:4, category:"Advanced DS", title:"Sum of Total Strength of Wizards",
    statement:"Sum of min(subarray) * sum(subarray) over all contiguous subarrays mod 10^9+7.",
    sample:"[1,3,1,2] -> 44",
    approach:"Monotonic stack for nearest smaller left/right + prefix sum of prefix sums in O(n).",
    code:`#define MOD 1000000007LL
int totalStrength(int s[], int n) {
    int L[1000], R[1000], st[1000], top = -1;
    long long P[1002] = {0}, PP[1003] = {0};
    for (int i = 0; i < n; i++) P[i + 1] = (P[i] + s[i]) % MOD;
    for (int i = 0; i <= n; i++) PP[i + 1] = (PP[i] + P[i]) % MOD;
    for (int i = 0; i < n; i++) {
        while (top >= 0 && s[st[top]] >= s[i]) top--;
        L[i] = (top >= 0) ? st[top] : -1; st[++top] = i;
    }
    top = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (top >= 0 && s[st[top]] > s[i]) top--;
        R[i] = (top >= 0) ? st[top] : n; st[++top] = i;
    }
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long lc = i - L[i], rc = R[i] - i;
        long long rightSum = (PP[R[i] + 1] - PP[i + 1] + MOD) % MOD;
        long long leftSum = (PP[i + 1] - PP[L[i] + 1] + MOD) % MOD;
        long long contrib = (lc * rightSum % MOD - rc * leftSum % MOD + MOD) % MOD;
        ans = (ans + contrib * s[i]) % MOD;
    }
    return (int)ans;
}` },
  { id:"D37", source:"DSA", num:37, day:4, category:"Advanced DS", title:"LRU Cache (O(1) get & put)",
    statement:"Design LRUCache with O(1) average get(key) and put(key, value) evicting least recently used key.",
    sample:"capacity, get, put",
    approach:"Doubly Linked List (MRU at head, LRU at tail) + direct index map (or open-addressing hash map).",
    code:`typedef struct { int key, val, prev, next; } LRUNode;
LRUNode nodes[1005];
int mapIdx[10005], head = 0, tail = 1, cap = 2, sz = 0, poolPos = 2;
void lruInit(int c) {
    cap = c; sz = 0; poolPos = 2;
    for (int i = 0; i < 10005; i++) mapIdx[i] = -1;
    nodes[head].next = tail; nodes[tail].prev = head;
}
void detach(int idx) {
    nodes[nodes[idx].prev].next = nodes[idx].next;
    nodes[nodes[idx].next].prev = nodes[idx].prev;
}
void attachFront(int idx) {
    nodes[idx].next = nodes[head].next; nodes[idx].prev = head;
    nodes[nodes[head].next].prev = idx; nodes[head].next = idx;
}
int lruGet(int key) {
    int idx = mapIdx[key];
    if (idx == -1) return -1;
    detach(idx); attachFront(idx);
    return nodes[idx].val;
}
void lruPut(int key, int val) {
    if (mapIdx[key] != -1) {
        int idx = mapIdx[key]; nodes[idx].val = val;
        detach(idx); attachFront(idx); return;
    }
    int idx;
    if (sz == cap) {
        idx = nodes[tail].prev; detach(idx);
        mapIdx[nodes[idx].key] = -1;
    } else { idx = poolPos++; sz++; }
    nodes[idx].key = key; nodes[idx].val = val;
    mapIdx[key] = idx; attachFront(idx);
}` }
];
