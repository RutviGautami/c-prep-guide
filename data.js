window.PREP_DATA = {
  roadmap: [
    {
      day: 1,
      title: "Day 1: Logic, Bits & Patterns",
      desc: "Basic loops, math, number systems, bitwise tricks, and star/number/alphabet patterns.",
      guide: "01_Basic_Logic_Bits_and_Patterns.md"
    },
    {
      day: 2,
      title: "Day 2: Arrays, Sorting & Strings",
      desc: "In-place array ops, 11 sorting algorithms, matrices, two pointers, sliding window, and pure-C parsing.",
      guide: "02_Arrays_Strings_and_Sorting.md"
    },
    {
      day: 3,
      title: "Day 3: Linked Lists, Stacks & Trees",
      desc: "Singly/doubly LL, prefix/postfix eval, monotonic stack, BST insert/delete, tree construction.",
      guide: "03_DSA_Core_and_Advanced.md"
    },
    {
      day: 4,
      title: "Day 4: Graphs, Greedy & DP",
      desc: "BFS/DFS, Dijkstra, Kruskal/Prim/Floyd, Functional Cycle, Knapsack, Rainwater, LRU Cache.",
      guide: "03_DSA_Core_and_Advanced.md"
    },
    {
      day: 5,
      title: "Day 5: Company Specials & Mocks",
      desc: "Struct-based OOP, bitmask DP, word/time conversions, and 2 timed mock tests.",
      guide: "04_Company_Rounds_and_Mock_Test.md"
    }
  ],

  overlaps: [
    "Trapping Rain Water: DSA #33 = Company #62",
    "Reverse Alphabets Keeping Specials: Basic #61 = Company #56",
    "Prime Check & Range: Basic #5 ↔ Company #19, #28",
    "Anagrams / Simqual: Basic #58 ↔ Company #7",
    "Median / K-th of 2 Sorted Arrays: Basic #42 ↔ Company #37",
    "Brackets & Expression Eval: DSA #5, #6, #9 ↔ Company #9",
    "Concentric Square Patterns: Basic #27 ↔ Company #63",
    "Factorial & Trailing Zeroes: Basic #1 ↔ Company #20"
  ],

  toolkit: [
    {
      title: "Manual String Helpers (No <string.h> or <ctype.h>)",
      code: `int my_strlen(const char *s) {
    int n = 0;
    while (s[n] != '\\0') n++;
    return n;
}
int my_strcmp(const char *a, const char *b) {
    int i = 0;
    while (a[i] && a[i] == b[i]) i++;
    return (unsigned char)a[i] - (unsigned char)b[i];
}
void my_strcpy(char *dst, const char *src) {
    int i = 0;
    while ((dst[i] = src[i]) != '\\0') i++;
}
int my_isdigit(char c) { return c >= '0' && c <= '9'; }
int my_isalpha(char c) { return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'); }
char my_tolower(char c) { return (c >= 'A' && c <= 'Z') ? (c + 32) : c; }`
    },
    {
      title: "Manual Math & Limits (No <math.h> or <limits.h>)",
      code: `#define MY_INT_MAX 2147483647
#define MY_INT_MIN (-2147483647 - 1)

int my_abs(int x) { return x < 0 ? -x : x; }
double my_fabs(double x) { return x < 0.0 ? -x : x; }
int my_min(int a, int b) { return a < b ? a : b; }
int my_max(int a, int b) { return a > b ? a : b; }
double my_pow_d(double base, int exp) {
    double res = 1.0;
    while (exp-- > 0) res *= base;
    return res;
}`
    },
    {
      title: "Manual Quick Sort (No qsort)",
      code: `void quick_sort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + (hi - lo) / 2], i = lo, j = hi;
    while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) {
            int t = a[i]; a[i] = a[j]; a[j] = t;
            i++; j--;
        }
    }
    if (lo < j) quick_sort(a, lo, j);
    if (i < hi) quick_sort(a, i, hi);
}`
    },
    {
      title: "Safe Input & Static Node Pool (Zero <stdlib.h>)",
      code: `void read_line(char *buf, int maxLen) {
    if (fgets(buf, maxLen, stdin) == NULL) { buf[0] = '\\0'; return; }
    int i = 0;
    while (buf[i]) {
        if (buf[i] == '\\n' || buf[i] == '\\r') { buf[i] = '\\0'; break; }
        i++;
    }
}

typedef struct Node { int data; struct Node *next; } Node;
Node pool[10000];
int poolIdx = 0;
Node* newNode(int v) {
    Node *n = &pool[poolIdx++];
    n->data = v; n->next = NULL;
    return n;
}`
    }
  ],

  mocks: [
    {
      title: "Mock Test 1 — Fundamentals & Company Logic",
      minutes: 60,
      questions: [
        {
          id: "M1-Q1",
          tag: "Easy • 10 min • Company #20 & #66",
          title: "Trailing Zeroes & Brian Kernighan Set Bits",
          prompt: "Given a non-negative integer n, print: (1) the number of trailing zeroes in n! in O(log5 n) time, and (2) the number of 1-bits in the binary representation of n using Brian Kernighan's algorithm.",
          hint: "For trailing zeroes: sum n/5 + n/25 + n/125... For set bits: loop n &= (n - 1) and increment count.",
          code: `int trailingZeroes(int n) {
    int ans = 0;
    for (long long p = 5; p <= n; p *= 5) ans += n / p;
    return ans;
}
int setBits(unsigned int n) {
    int c = 0;
    while (n > 0) { n &= (n - 1); c++; }
    return c;
}`
        },
        {
          id: "M1-Q2",
          tag: "Easy-Med • 15 min • Basic #60",
          title: "Run-Length String Decoder",
          prompt: "Decode a compressed string where each character may be preceded by a multi-digit repeat count (default count = 1 if no digit precedes it). Example: 2a3bc4dE5F2G7H -> aabbbcddddEFFFFFGGHHHHHHH. Use zero <ctype.h>/<string.h>.",
          hint: "Parse consecutive digits ('0' <= c && c <= '9') into count = count*10 + (c - '0'). If count == 0, set count = 1.",
          code: `void decode(const char *s) {
    int i = 0;
    while (s[i]) {
        int count = 0;
        while (s[i] >= '0' && s[i] <= '9') {
            count = count * 10 + (s[i] - '0');
            i++;
        }
        if (count == 0) count = 1;
        if (s[i]) {
            for (int k = 0; k < count; k++) putchar(s[i]);
            i++;
        }
    }
}`
        },
        {
          id: "M1-Q3",
          tag: "Medium • 15 min • Company #61",
          title: "Row with Maximum 1s in Sorted Binary Matrix",
          prompt: "Given an R x C matrix where every row is sorted in non-decreasing order (0s before 1s), return the smallest 0-based row index with the maximum number of 1s in O(R + C) time.",
          hint: "Start at top-right (r = 0, c = C - 1). Move left while mat[r][c] == 1 (updating bestRow = r); otherwise move down.",
          code: `int rowWithMax1s(int mat[][100], int R, int C) {
    int r = 0, c = C - 1, best = -1;
    while (r < R && c >= 0) {
        if (mat[r][c] == 1) { best = r; c--; }
        else r++;
    }
    return best;
}`
        },
        {
          id: "M1-Q4",
          tag: "Medium • 20 min • Company #68",
          title: "Subarray Sum Equals K (With Negatives)",
          prompt: "Count total contiguous subarrays whose sum equals k in an integer array containing positive, negative, and zero values.",
          hint: "Use prefix sums + a manual open-addressing hash map storing frequency of each prefix sum seen so far (seeded with {0: 1}).",
          code: `#define HSIZE 4099
typedef struct { long long key; int val, used; } HNode;
int hfn(long long k) { long long h = k % HSIZE; return (int)(h < 0 ? h + HSIZE : h); }
void hadd(HNode t[], long long k, int d) {
    int i = hfn(k);
    while (t[i].used && t[i].key != k) i = (i + 1) % HSIZE;
    if (!t[i].used) { t[i].used = 1; t[i].key = k; t[i].val = 0; }
    t[i].val += d;
}
int hget(HNode t[], long long k) {
    int i = hfn(k);
    while (t[i].used) {
        if (t[i].key == k) return t[i].val;
        i = (i + 1) % HSIZE;
    }
    return 0;
}
int subarraySum(int a[], int n, long long k) {
    HNode t[HSIZE] = {0};
    hadd(t, 0, 1);
    long long pref = 0; int ans = 0;
    for (int i = 0; i < n; i++) {
        pref += a[i];
        ans += hget(t, pref - k);
        hadd(t, pref, 1);
    }
    return ans;
}`
        }
      ]
    },
    {
      title: "Mock Test 2 — DSA & Hard Company Round",
      minutes: 90,
      questions: [
        {
          id: "M2-Q1",
          tag: "Medium • 20 min • DSA #4",
          title: "Add Two Numbers (Reverse Linked Lists)",
          prompt: "Given two non-empty linked lists representing digits in reverse order (e.g. [2,4,3] + [5,6,4]), return the sum as a linked list ([7,0,8]).",
          hint: "Use a dummy head, carry variable, and loop while (l1 || l2 || carry).",
          code: `Node* addTwoNumbers(Node *l1, Node *l2) {
    Node dummy = {0, NULL}, *tail = &dummy;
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
}`
        },
        {
          id: "M2-Q2",
          tag: "Medium • 20 min • DSA #17",
          title: "Build Binary Tree from Inorder & Postorder",
          prompt: "Given inorder[] and postorder[] arrays of length n, reconstruct the binary tree and print its preorder traversal.",
          hint: "Consume postorder from right to left (n-1 down to 0). Build the RIGHT subtree before the LEFT subtree!",
          code: `TreeNode* build(int in[], int post[], int inL, int inR, int *pIdx) {
    if (inL > inR) return NULL;
    int val = post[(*pIdx)--];
    TreeNode *root = newTreeNode(val);
    int mid = inL;
    while (mid <= inR && in[mid] != val) mid++;
    root->right = build(in, post, mid + 1, inR, pIdx);
    root->left = build(in, post, inL, mid - 1, pIdx);
    return root;
}`
        },
        {
          id: "M2-Q3",
          tag: "Medium • 25 min • Company #62 / DSA #33",
          title: "Trapping Rain Water (Two Pointers)",
          prompt: "Compute total trapped rainwater for elevation array height[n] in O(n) time and O(1) space.",
          hint: "Maintain l=0, r=n-1, lMax=0, rMax=0. Always advance the side with smaller height.",
          code: `int trap(int h[], int n) {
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
}`
        },
        {
          id: "M2-Q4",
          tag: "Hard • 25 min • DSA #24",
          title: "Longest Cycle in Functional Directed Graph",
          prompt: "Given edges[0..n-1] where node i has at most one outgoing edge edges[i] (-1 if none), find the length of the longest cycle (-1 if none) in O(n) time.",
          hint: "Use a global monotonic timer stepTime[n] and record startTime for each traversal. If you hit a node with stepTime[u] >= startTime, cycle length is timer - stepTime[u].",
          code: `int longestCycle(int edges[], int n) {
    int seenAt[10000] = {0};
    int timer = 1, ans = -1;
    for (int i = 0; i < n; i++) {
        if (seenAt[i]) continue;
        int start = timer, u = i;
        while (u != -1 && !seenAt[u]) {
            seenAt[u] = timer++;
            u = edges[u];
        }
        if (u != -1 && seenAt[u] >= start) {
            int len = timer - seenAt[u];
            if (len > ans) ans = len;
        }
    }
    return ans;
}`
        }
      ]
    }
  ],

  problems: [
    ...(window.PREP_BASIC || []),
    ...(window.PREP_DSA || []),
    ...(window.PREP_COMPANY || [])
  ]
};
