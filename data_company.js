window.PREP_COMPANY = [
  { id:"C1", source:"Company", num:1, day:2, category:"Arrays & Hashing", title:"Dominant Number in an Array",
    statement:"Identify all numbers whose frequency is strictly greater than the count of unique elements in the array.",
    sample:"[1,2,3,1,1,4,5,1,1,1] -> [1]",
    approach:"Sort manually, count unique elements U, then scan runs and print any run with length > U.",
    code:`#include <stdio.h>
void sortArr(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
}
void findDominant(int a[], int n) {
    sortArr(a, n);
    int uniq = 0;
    for (int i = 0; i < n; i++) if (i == 0 || a[i] != a[i - 1]) uniq++;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        if (j - i > uniq) printf("%d ", a[i]);
        i = j;
    }
}` },
  { id:"C2", source:"Company", num:2, day:2, category:"Arrays & Hashing", title:"Max, 2nd Max, Min & 2nd Min",
    statement:"Find Max, 2nd Max, Min, and 2nd Min from an array with at least 4 distinct elements.",
    sample:"[10,5,20,8,15] -> 20, 15, 5, 8",
    approach:"Single O(n) pass tracking max1, max2, min1, min2 with distinctness checks.",
    code:`#include <stdio.h>
#define INF 2147483647
void fourExtremes(int a[], int n) {
    int mx1 = -INF, mx2 = -INF, mn1 = INF, mn2 = INF;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (x > mx1) { mx2 = mx1; mx1 = x; }
        else if (x > mx2 && x != mx1) mx2 = x;
        if (x < mn1) { mn2 = mn1; mn1 = x; }
        else if (x < mn2 && x != mn1) mn2 = x;
    }
    printf("Max=%d 2ndMax=%d Min=%d 2ndMin=%d\\n", mx1, mx2, mn1, mn2);
}` },
  { id:"C3", source:"Company", num:3, day:5, category:"Struct / OOP Design", title:"Time Class (AddSeconds & SubtractSeconds)",
    statement:"Represent Hr:Min:Sec and support AddSeconds and SubtractSeconds with proper rollover.",
    sample:"02:30:45 + 50s -> 02:31:35",
    approach:"Use a C struct Time { int hr, min, sec; }; convert to total seconds, add/sub delta, normalize.",
    code:`#include <stdio.h>
typedef struct { int hr, min, sec; } Time;
void addSeconds(Time *t, int s) {
    int tot = t->hr * 3600 + t->min * 60 + t->sec + s;
    tot = ((tot % 86400) + 86400) % 86400;
    t->hr = tot / 3600; t->min = (tot % 3600) / 60; t->sec = tot % 60;
}
void subtractSeconds(Time *t, int s) { addSeconds(t, -s); }
void printTime(const Time *t) { printf("%02d : %02d : %02d\\n", t->hr, t->min, t->sec); }` },
  { id:"C4", source:"Company", num:4, day:5, category:"Greedy & Parsing", title:"Maximum Price Selection Problem",
    statement:"Given 'price:category' items, pick at most N items total and at most K per category to maximize total price.",
    sample:"N=4, K=2 -> 1250",
    approach:"Parse price:cat manually (no sscanf), sort descending by price, greedily pick if category count < K.",
    code:`typedef struct { int price; char cat[40]; } Item;
int my_cmp(const char *a, const char *b) { int i=0; while(a[i]&&a[i]==b[i])i++; return a[i]-b[i]; }
void parseItem(const char *s, Item *it) {
    int i = 0, p = 0, j = 0;
    while (s[i] && s[i] != ':') { p = p * 10 + (s[i] - '0'); i++; }
    if (s[i] == ':') i++;
    while (s[i] && j < 39) it->cat[j++] = s[i++];
    it->cat[j] = '\\0'; it->price = p;
}
int maxPriceSelection(const char *raw[], int M, int N, int K) {
    Item it[100]; char cats[100][40]; int cnt[100] = {0}, cN = 0;
    for (int i = 0; i < M; i++) parseItem(raw[i], &it[i]);
    for (int i = 0; i < M - 1; i++)
        for (int j = 0; j < M - 1 - i; j++)
            if (it[j].price < it[j + 1].price) { Item t = it[j]; it[j] = it[j + 1]; it[j + 1] = t; }
    int total = 0, picked = 0;
    for (int i = 0; i < M && picked < N; i++) {
        int id = -1;
        for (int c = 0; c < cN; c++) if (my_cmp(cats[c], it[i].cat) == 0) { id = c; break; }
        if (id == -1) { id = cN++; int k=0; while((cats[id][k]=it[i].cat[k])!='\\0')k++; }
        if (cnt[id] < K) { cnt[id]++; total += it[i].price; picked++; }
    }
    return total;
}` },
  { id:"C5", source:"Company", num:5, day:5, category:"Strings & Sorting", title:"Sentence Similarity Ranking",
    statement:"Score each sentence by positional case-insensitive character matches of same-length words vs secret word; sort descending.",
    sample:"secret='cat' -> scores [7,3,2,1]",
    approach:"Split words manually on spaces, compare wLen == secLen using manual my_tolower, stable-sort descending.",
    code:`char my_low(char c) { return (c >= 'A' && c <= 'Z') ? c + 32 : c; }
int scoreSentence(const char *s, const char *sec) {
    int secLen = 0; while (sec[secLen]) secLen++;
    int score = 0, i = 0;
    while (s[i]) {
        while (s[i] == ' ') i++;
        if (!s[i]) break;
        int st = i; while (s[i] && s[i] != ' ') i++;
        if (i - st == secLen) {
            for (int k = 0; k < secLen; k++)
                if (my_low(s[st + k]) == my_low(sec[k])) score++;
        }
    }
    return score;
}` },
  { id:"C6", source:"Company", num:6, day:2, category:"Strings", title:"Find All Harmonious Substrings",
    statement:"Collect all contiguous substrings where max_char_freq - min_char_freq <= 1.",
    sample:"\"ABA\" -> [\"A\",\"B\",\"A\",\"AB\",\"BA\",\"ABA\"]",
    approach:"O(n^2) start i, expand j updating freq[256], compute maxF - minF (over non-zero freqs).",
    code:`#include <stdio.h>
void harmoniousSubstrings(const char *s) {
    for (int i = 0; s[i]; i++) {
        int freq[256] = {0};
        for (int j = i; s[j]; j++) {
            freq[(unsigned char)s[j]]++;
            int mn = 1000000, mx = 0;
            for (int c = 0; c < 256; c++) {
                if (freq[c] > 0) {
                    if (freq[c] < mn) mn = freq[c];
                    if (freq[c] > mx) mx = freq[c];
                }
            }
            if (mx - mn <= 1) {
                for (int k = i; k <= j; k++) putchar(s[k]);
                putchar('\\n');
            }
        }
    }
}` },
  { id:"C7", source:"Company", num:7, day:2, category:"Strings", title:"Simqual String Problem (Anagram Check)",
    statement:"Check if two strings have same length and exact same character frequencies.",
    sample:"listen & silent -> Simqual",
    approach:"Check equal length; increment freq[256] for s1 and decrement for s2; verify all 0.",
    code:`int isSimqual(const char *a, const char *b) {
    int n1 = 0, n2 = 0;
    while (a[n1]) n1++;
    while (b[n2]) n2++;
    if (n1 != n2) return 0;
    int freq[256] = {0};
    for (int i = 0; i < n1; i++) {
        freq[(unsigned char)a[i]]++;
        freq[(unsigned char)b[i]]--;
    }
    for (int i = 0; i < 256; i++) if (freq[i] != 0) return 0;
    return 1;
}` },
  { id:"C8", source:"Company", num:8, day:4, category:"Dynamic Programming", title:"Coin Change (Min Coins + Breakdown)",
    statement:"Find minimum coins needed to make amount from given denominations.",
    sample:"Amount=27, {1,2,5,10} -> 4 (10+10+5+2)",
    approach:"dp[a] = min(dp[a], 1 + dp[a - coin]); store parent[a] = coin to print the breakdown.",
    code:`#include <stdio.h>
void coinChange(int coins[], int m, int amt) {
    int dp[1001], pick[1001];
    for (int i = 0; i <= amt; i++) { dp[i] = 1000000; pick[i] = -1; }
    dp[0] = 0;
    for (int a = 1; a <= amt; a++) {
        for (int j = 0; j < m; j++) {
            if (coins[j] <= a && dp[a - coins[j]] + 1 < dp[a]) {
                dp[a] = dp[a - coins[j]] + 1;
                pick[a] = coins[j];
            }
        }
    }
    printf("Min coins: %d\\nBreakdown: ", dp[amt]);
    for (int cur = amt; cur > 0 && pick[cur] != -1; cur -= pick[cur]) printf("%d ", pick[cur]);
}` },
  { id:"C9", source:"Company", num:9, day:3, category:"Stack & Queue", title:"Check for Balanced Brackets",
    statement:"Check if expression containing (), {}, [] is balanced.",
    sample:"\"{[()]}\" -> Balanced | \"{[(])}\" -> Not Balanced",
    approach:"Char stack: push opening brackets; on closing, verify top matches and pop.",
    code:`int isBalanced(const char *s) {
    char st[1000]; int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') st[++top] = c;
        else if (c == ')' || c == '}' || c == ']') {
            if (top < 0) return 0;
            char o = st[top--];
            if ((c == ')' && o != '(') || (c == '}' && o != '{') || (c == ']' && o != '[')) return 0;
        }
    }
    return top == -1;
}` },
  { id:"C10", source:"Company", num:10, day:2, category:"Matrix", title:"Rotate N x M Matrix 90° Clockwise",
    statement:"Rotate a non-square N x M matrix 90 degrees clockwise into an M x N matrix.",
    sample:"2x4 -> 4x2",
    approach:"out[j][N - 1 - i] = mat[i][j] for 0 <= i < N, 0 <= j < M.",
    code:`#include <stdio.h>
void rotate90CW(int mat[][50], int N, int M, int out[][50]) {
    for (int i = 0; i < N; i++)
        for (int j = 0; j < M; j++)
            out[j][N - 1 - i] = mat[i][j];
}` },
  { id:"C11", source:"Company", num:11, day:2, category:"Strings & Sorting", title:"Form the Largest Number",
    statement:"Arrange non-negative integers so their concatenation forms the largest number string.",
    sample:"[3, 30, 34, 5, 9] -> \"9534330\"",
    approach:"Manual string concat ab vs ba; sort descending by my_strcmp(ab, ba). Handle all-'0' edge case.",
    code:`#include <stdio.h>
void my_concat(char *d, const char *a, const char *b) {
    int p = 0;
    for (int i = 0; a[i]; i++) d[p++] = a[i];
    for (int i = 0; b[i]; i++) d[p++] = b[i];
    d[p] = '\\0';
}
int cmpStr(const char *a, const char *b) { int i=0; while(a[i]&&a[i]==b[i])i++; return (unsigned char)a[i]-(unsigned char)b[i]; }
void largestNumber(char strs[][20], int n) {
    char ab[40], ba[40], tmp[20];
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++) {
            my_concat(ab, strs[j], strs[j + 1]);
            my_concat(ba, strs[j + 1], strs[j]);
            if (cmpStr(ab, ba) < 0) {
                int k=0; while((tmp[k]=strs[j][k])!='\\0')k++;
                k=0; while((strs[j][k]=strs[j+1][k])!='\\0')k++;
                k=0; while((strs[j+1][k]=tmp[k])!='\\0')k++;
            }
        }
    if (strs[0][0] == '0') { printf("0\\n"); return; }
    for (int i = 0; i < n; i++) printf("%s", strs[i]);
}` },
  { id:"C12", source:"Company", num:12, day:4, category:"Greedy", title:"Jump Game — Reach Last Index",
    statement:"Each nums[i] is max jump length. Determine if last index is reachable from index 0.",
    sample:"[2,3,1,1,4] -> True | [3,2,1,0,4] -> False",
    approach:"Track maxReach; if i > maxReach return 0; update maxReach = max(maxReach, i + nums[i]).",
    code:`int canJump(int nums[], int n) {
    int maxReach = 0;
    for (int i = 0; i < n; i++) {
        if (i > maxReach) return 0;
        if (i + nums[i] > maxReach) maxReach = i + nums[i];
    }
    return 1;
}` },
  { id:"C13", source:"Company", num:13, day:4, category:"Greedy", title:"Best Time to Buy & Sell Stock II",
    statement:"Maximize profit with unlimited transactions (at most 1 share held at a time).",
    sample:"[7,1,5,3,6,4] -> 7",
    approach:"Sum every upward slope: if (prices[i] > prices[i-1]) profit += prices[i] - prices[i-1].",
    code:`int maxProfit(int prices[], int n) {
    int profit = 0;
    for (int i = 1; i < n; i++) {
        if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
    }
    return profit;
}` },
  { id:"C14", source:"Company", num:14, day:5, category:"Dynamic Programming", title:"Maximum Students Taking Exam",
    statement:"Place max students on '.' seats in m x n grid with no cheating (left, right, upper-left, upper-right).",
    sample:"Bitmask DP across rows",
    approach:"Bitmask per row + manual popcount(mask) via Brian Kernighan's loop (no __builtin_popcount).",
    code:`int popcnt(int m) { int c = 0; while (m) { m &= (m - 1); c++; } return c; }
int maxStudents(char seats[][10], int R, int C) {
    int avail[10] = {0}, dp[10][256];
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) if (seats[r][c] == '.') avail[r] |= (1 << c);
    int M = 1 << C;
    for (int r = 0; r < R; r++) for (int m = 0; m < M; m++) dp[r][m] = -1;
    for (int m = 0; m < M; m++)
        if ((m & avail[0]) == m && (m & (m >> 1)) == 0) dp[0][m] = popcnt(m);
    for (int r = 1; r < R; r++) {
        for (int m = 0; m < M; m++) {
            if ((m & avail[r]) != m || (m & (m >> 1)) != 0) continue;
            for (int pm = 0; pm < M; pm++) {
                if (dp[r - 1][pm] == -1) continue;
                if ((m & (pm >> 1)) == 0 && (m & (pm << 1)) == 0) {
                    int cand = dp[r - 1][pm] + popcnt(m);
                    if (cand > dp[r][m]) dp[r][m] = cand;
                }
            }
        }
    }
    int ans = 0;
    for (int m = 0; m < M; m++) if (dp[R - 1][m] > ans) ans = dp[R - 1][m];
    return ans;
}` },
  { id:"C15", source:"Company", num:15, day:2, category:"Arrays", title:"Find the Repeated Number (O(n), O(1))",
    statement:"Array of n+1 integers in [1, n] has one repeated number. Find it in O(n) time.",
    sample:"[1,3,4,2,2] -> 2",
    approach:"Floyd's Tortoise & Hare cycle detection on index->value pointers.",
    code:`int findDuplicate(int nums[]) {
    int slow = nums[0], fast = nums[0];
    do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast);
    slow = nums[0];
    while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }
    return slow;
}` },
  { id:"C16", source:"Company", num:16, day:1, category:"Patterns", title:"Butterfly Pattern",
    statement:"Print symmetric butterfly star pattern for N.",
    sample:"N=4",
    approach:"Upper half i=1..n, lower half i=n-1..1: i stars, 2*(n-i) spaces, i stars.",
    code:`#include <stdio.h>
void butterfly(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) printf("*");
        for (int j = 0; j < 2 * (n - i); j++) printf(" ");
        for (int j = 0; j < i; j++) printf("*");
        printf("\\n");
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 0; j < i; j++) printf("*");
        for (int j = 0; j < 2 * (n - i); j++) printf(" ");
        for (int j = 0; j < i; j++) printf("*");
        printf("\\n");
    }
}` },
  { id:"C17", source:"Company", num:17, day:1, category:"Math", title:"Check Perfect Number (O(√n), O(1))",
    statement:"Check if num equals sum of proper positive divisors.",
    sample:"28 -> true | 7 -> false",
    approach:"Loop i=2 while i*i <= n; add i and n/i (guarding i != n/i), plus 1 if n > 1.",
    code:`int isPerfect(int n) {
    if (n <= 1) return 0;
    int sum = 1;
    for (int i = 2; (long long)i * i <= n; i++) {
        if (n % i == 0) {
            sum += i;
            if (i != n / i) sum += n / i;
        }
    }
    return sum == n;
}` },
  { id:"C18", source:"Company", num:18, day:1, category:"Math", title:"Square Root Sqrt(x) Floor (O(log x))",
    statement:"Return floor(sqrt(x)) without built-in sqrt or exponent operators.",
    sample:"x=8 -> 2",
    approach:"Binary search on [1, x/2] checking mid <= x / mid to prevent overflow.",
    code:`int mySqrt(int x) {
    if (x < 2) return x;
    int lo = 1, hi = x / 2, ans = 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid <= x / mid) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}` },
  { id:"C19", source:"Company", num:19, day:1, category:"Math", title:"Check Prime Number",
    statement:"Determine whether x is prime in O(1) space.",
    sample:"7 -> true | 10 -> false",
    approach:"Reject x < 2; check divisors i = 2 while i * i <= x.",
    code:`int isPrime(int x) {
    if (x < 2) return 0;
    for (int i = 2; (long long)i * i <= x; i++) if (x % i == 0) return 0;
    return 1;
}` },
  { id:"C20", source:"Company", num:20, day:1, category:"Math", title:"Factorial Trailing Zeroes",
    statement:"Count trailing zeroes in n!.",
    sample:"n=5 -> 1 | n=3 -> 0",
    approach:"Sum n/5 + n/25 + n/125... using long long p *= 5.",
    code:`int trailingZeroes(int n) {
    int cnt = 0;
    for (long long p = 5; p <= n; p *= 5) cnt += (int)(n / p);
    return cnt;
}` },
  { id:"C21", source:"Company", num:21, day:3, category:"Stack & Queue", title:"Next Greater Element",
    statement:"For each element, find the first greater element to its right (-1 if none).",
    sample:"[1,3,2,4] -> [3,4,4,-1]",
    approach:"Scan right-to-left maintaining a monotonic decreasing stack.",
    code:`void nextGreater(int a[], int n, int nge[]) {
    int st[1000], top = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (top >= 0 && st[top] <= a[i]) top--;
        nge[i] = (top >= 0) ? st[top] : -1;
        st[++top] = a[i];
    }
}` },
  { id:"C22", source:"Company", num:22, day:1, category:"Math", title:"Find K-th Factor of N",
    statement:"Find the k-th positive factor of n in ascending order (-1 if fewer than k factors).",
    sample:"n=12, k=5 -> 6",
    approach:"Collect small factors <= sqrt(n) and large factors n/i in O(√n).",
    code:`int kthFactor(int n, int k) {
    int small[1000], large[1000], sN = 0, lN = 0;
    for (int i = 1; (long long)i * i <= n; i++) {
        if (n % i == 0) {
            small[sN++] = i;
            if (i != n / i) large[lN++] = n / i;
        }
    }
    if (k <= sN) return small[k - 1];
    if (k <= sN + lN) return large[lN - (k - sN)];
    return -1;
}` },
  { id:"C23", source:"Company", num:23, day:2, category:"Sorting", title:"Sort Array Ascending & Descending",
    statement:"Display array sorted in both ascending and descending order.",
    sample:"[4,2,7,1] -> [1,2,4,7] & [7,4,2,1]",
    approach:"Sort ascending manually, print forward then backward.",
    code:`#include <stdio.h>
void qSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int p = a[(lo + hi) / 2], i = lo, j = hi;
    while (i <= j) {
        while (a[i] < p) i++;
        while (a[j] > p) j--;
        if (i <= j) { int t = a[i]; a[i] = a[j]; a[j] = t; i++; j--; }
    }
    if (lo < j) qSort(a, lo, j);
    if (i < hi) qSort(a, i, hi);
}
void printAscDesc(int a[], int n) {
    qSort(a, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d ", a[i]); printf("\\n");
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]); printf("\\n");
}` },
  { id:"C24", source:"Company", num:24, day:1, category:"Basic Logic", title:"Simple Calculator",
    statement:"Take two numbers and an operator (+,-,*,/) and display the result.",
    sample:"8, 4, * -> 32",
    approach:"Switch on operator; guard against division by zero.",
    code:`#include <stdio.h>
int main() {
    double a, b; char op;
    scanf("%lf %lf %c", &a, &b, &op);
    if (op == '+') printf("%.2f\\n", a + b);
    else if (op == '-') printf("%.2f\\n", a - b);
    else if (op == '*') printf("%.2f\\n", a * b);
    else if (op == '/') printf(b != 0 ? "%.2f\\n" : "Err\\n", b != 0 ? a / b : 0.0);
    return 0;
}` },
  { id:"C25", source:"Company", num:25, day:2, category:"Arrays & Hashing", title:"Two Sum (Indices)",
    statement:"Find 0-based indices of two numbers summing to target (exactly one solution).",
    sample:"[2,4,10,6,7], target=6 -> [0,1]",
    approach:"Manual open-addressing hash map storing value -> index in O(n).",
    code:`#define HS 4099
typedef struct { int key, idx, used; } Entry;
int hf(int k) { int h = k % HS; return h < 0 ? h + HS : h; }
void twoSum(int a[], int n, int target, int *i1, int *i2) {
    Entry tbl[HS] = {0};
    for (int i = 0; i < n; i++) {
        int need = target - a[i], pos = hf(need);
        while (tbl[pos].used) {
            if (tbl[pos].key == need) { *i1 = tbl[pos].idx; *i2 = i; return; }
            pos = (pos + 1) % HS;
        }
        pos = hf(a[i]);
        while (tbl[pos].used && tbl[pos].key != a[i]) pos = (pos + 1) % HS;
        tbl[pos].used = 1; tbl[pos].key = a[i]; tbl[pos].idx = i;
    }
}` },
  { id:"C26", source:"Company", num:26, day:2, category:"Arrays", title:"Rearrange Array Alternately (Halves)",
    statement:"Interleave elements from first half and second half of an even-length array.",
    sample:"[1,2,3,4,5,6] -> [1,4,2,5,3,6]",
    approach:"out[2*i] = a[i]; out[2*i + 1] = a[n/2 + i] for i = 0..n/2-1.",
    code:`void alternateHalves(int a[], int n, int out[]) {
    int half = n / 2;
    for (int i = 0; i < half; i++) {
        out[2 * i] = a[i];
        out[2 * i + 1] = a[half + i];
    }
}` },
  { id:"C27", source:"Company", num:27, day:1, category:"Math", title:"Happy Number",
    statement:"Determine if repeated sum of squares of digits reaches 1.",
    sample:"19 -> Happy | 4 -> Not Happy",
    approach:"Floyd's cycle detection (slow = next(slow), fast = next(next(fast))) in O(1) space.",
    code:`int sqSum(int n) { int s = 0; while (n) { int d = n % 10; s += d * d; n /= 10; } return s; }
int isHappy(int n) {
    int slow = n, fast = n;
    do { slow = sqSum(slow); fast = sqSum(sqSum(fast)); } while (slow != fast);
    return slow == 1;
}` },
  { id:"C28", source:"Company", num:28, day:1, category:"Math", title:"Largest 5-Digit Prime with Digit Twice",
    statement:"Find largest 5-digit prime containing digit n (0..9) exactly two times.",
    sample:"n=3 -> 99833 | n=7 -> 99787",
    approach:"Loop x from 99999 down to 10000; check digitCount(x, n) == 2 first, then isPrime(x).",
    code:`int isPrime5(int x) {
    if (x < 2) return 0;
    for (int i = 2; i * i <= x; i++) if (x % i == 0) return 0;
    return 1;
}
int largest5DigitPrime(int d) {
    for (int x = 99999; x >= 10000; x--) {
        int t = x, cnt = 0;
        while (t > 0) { if (t % 10 == d) cnt++; t /= 10; }
        if (cnt == 2 && isPrime5(x)) return x;
    }
    return -1;
}` },
  { id:"C29", source:"Company", num:29, day:4, category:"Dynamic Programming", title:"LEGO Tower (Alternate Color Stack)",
    statement:"Pick one block from red[i] or blue[i] at each index alternating colors to maximize height.",
    sample:"red=[3,5,2], blue=[4,1,6] -> 14",
    approach:"dpR = dpB_prev + red[i]; dpB = dpR_prev + blue[i]; return max(dpR, dpB).",
    code:`int maxTowerHeight(int red[], int blue[], int n) {
    long long dpR = 0, dpB = 0;
    for (int i = 0; i < n; i++) {
        long long nR = dpB + red[i];
        long long nB = dpR + blue[i];
        dpR = nR; dpB = nB;
    }
    return (int)(dpR > dpB ? dpR : dpB);
}` },
  { id:"C30", source:"Company", num:30, day:2, category:"Arrays", title:"Pivot Index",
    statement:"Find first index where sum of left elements equals sum of right elements.",
    sample:"[1,7,3,6,5,6] -> 3",
    approach:"Compute total sum, maintain leftSum; check leftSum == total - leftSum - a[i].",
    code:`int pivotIndex(int a[], int n) {
    long long total = 0, left = 0;
    for (int i = 0; i < n; i++) total += a[i];
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) return i;
        left += a[i];
    }
    return -1;
}` },
  { id:"C31", source:"Company", num:31, day:1, category:"Basic Logic", title:"Electricity Bill Calculator",
    statement:"Slab rates: 0-30 @2.70, 31-100 @4.00, 101-200 @5.40, >200 @6.40; minimum Rs. 125.",
    sample:"50 units -> 161.0 | 20 units -> 125.0",
    approach:"Accumulate slab tiers; if (bill < 125.0) bill = 125.0.",
    code:`double calcBill(int u) {
    double b = 0.0;
    if (u <= 30) b = u * 2.70;
    else if (u <= 100) b = 30 * 2.70 + (u - 30) * 4.00;
    else if (u <= 200) b = 30 * 2.70 + 70 * 4.00 + (u - 100) * 5.40;
    else b = 30 * 2.70 + 70 * 4.00 + 100 * 5.40 + (u - 200) * 6.40;
    if (b < 125.0) b = 125.0;
    return b;
}` },
  { id:"C32", source:"Company", num:32, day:1, category:"Patterns", title:"Pyramid Star Pattern",
    statement:"Print centered pyramid of stars with single spaces.",
    sample:"N=5",
    approach:"Row i=1..n: print n-i spaces, then i copies of '* '.",
    code:`#include <stdio.h>
void pyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) printf(" ");
        for (int j = 0; j < i; j++) printf("* ");
        printf("\\n");
    }
}` },
  { id:"C33", source:"Company", num:33, day:2, category:"Arrays", title:"Max Sum Subarray of Size K",
    statement:"Find maximum sum of any contiguous subarray of length k.",
    sample:"[2,1,5,1,3,2], k=3 -> 9",
    approach:"Fixed-size sliding window: add a[i], subtract a[i-k] for i >= k.",
    code:`long long maxSubarrayK(int a[], int n, int k) {
    long long win = 0;
    for (int i = 0; i < k; i++) win += a[i];
    long long best = win;
    for (int i = k; i < n; i++) {
        win += a[i] - a[i - k];
        if (win > best) best = win;
    }
    return best;
}` },
  { id:"C34", source:"Company", num:34, day:2, category:"Strings", title:"Longest Common Prefix",
    statement:"Find longest common prefix among an array of strings.",
    sample:"[\"flowers\",\"flow\",\"fly\",\"flight\"] -> \"fl\"",
    approach:"Compare character j across all strings starting from j=0 until mismatch or '\\0'.",
    code:`void longestCommonPrefix(char strs[][50], int n, char out[]) {
    if (n == 0) { out[0] = '\\0'; return; }
    int j = 0;
    while (strs[0][j]) {
        char c = strs[0][j];
        for (int i = 1; i < n; i++) {
            if (strs[i][j] != c) { out[j] = '\\0'; return; }
        }
        out[j] = c; j++;
    }
    out[j] = '\\0';
}` },
  { id:"C35", source:"Company", num:35, day:2, category:"Arrays", title:"Count Duplicate Numbers in Array",
    statement:"Count how many distinct values appear more than once.",
    sample:"[1,2,3,2,4,1,5,1] -> 2",
    approach:"Sort manually; count runs of length >= 2.",
    code:`int countDuplicates(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    int dups = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        if (j - i > 1) dups++;
        i = j;
    }
    return dups;
}` },
  { id:"C36", source:"Company", num:36, day:2, category:"Greedy", title:"Minimum Training Hours to Equalize Skills",
    statement:"Increase any student's skill by 1 per hour; find min hours to make any two students equal.",
    sample:"[1,3,6] -> 2 | [4,10,7,6] -> 1",
    approach:"Sort skills ascending; answer is minimum difference a[i+1] - a[i].",
    code:`int minTrainingHours(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    int ans = a[1] - a[0];
    for (int i = 1; i < n - 1; i++)
        if (a[i + 1] - a[i] < ans) ans = a[i + 1] - a[i];
    return ans;
}` },
  { id:"C37", source:"Company", num:37, day:2, category:"Arrays", title:"K-th Element of Two Sorted Arrays",
    statement:"Find the k-th element (1-based) in the union of two sorted arrays.",
    sample:"a=[2,3,6,7,9], b=[1,4,8,10], k=5 -> 6",
    approach:"Two-pointer step k times in O(k).",
    code:`int kthElement(int a[], int m, int b[], int n, int k) {
    int i = 0, j = 0, ans = 0;
    while (k--) {
        if (i < m && (j >= n || a[i] <= b[j])) ans = a[i++];
        else ans = b[j++];
    }
    return ans;
}` },
  { id:"C38", source:"Company", num:38, day:1, category:"Patterns", title:"Swastika Pattern",
    statement:"Print odd-sized N x N swastika pattern.",
    sample:"N=7",
    approach:"mid = n/2; check arms and borders.",
    code:`#include <stdio.h>
void swastika(int n) {
    int mid = n / 2;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int star = (i == mid || j == mid ||
                        (i == 0 && j > mid) || (i == n - 1 && j < mid) ||
                        (j == 0 && i < mid) || (j == n - 1 && i > mid));
            printf(star ? "* " : "  ");
        }
        printf("\\n");
    }
}` },
  { id:"C39", source:"Company", num:39, day:1, category:"Patterns", title:"Pascal's Triangle",
    statement:"Print Pascal's triangle up to N rows.",
    sample:"N=5",
    approach:"Iterative binomial coefficient: val = val * (i - j) / (j + 1).",
    code:`#include <stdio.h>
void pascal(int n) {
    for (int i = 0; i < n; i++) {
        for (int s = 0; s < n - 1 - i; s++) printf(" ");
        long long val = 1;
        for (int j = 0; j <= i; j++) {
            printf("%lld ", val);
            val = val * (i - j) / (j + 1);
        }
        printf("\\n");
    }
}` },
  { id:"C40", source:"Company", num:40, day:2, category:"Arrays", title:"Difference: 2nd Largest - 2nd Smallest",
    statement:"Find (2nd largest - 2nd smallest) in an array.",
    sample:"[5,1,9,7,1,5,3] -> 4",
    approach:"Track distinct max1, max2, min1, min2 in one O(n) pass.",
    code:`#define INF 2147483647
int diff2nd(int a[], int n) {
    int mx1 = -INF, mx2 = -INF, mn1 = INF, mn2 = INF;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (x > mx1) { mx2 = mx1; mx1 = x; } else if (x > mx2 && x != mx1) mx2 = x;
        if (x < mn1) { mn2 = mn1; mn1 = x; } else if (x < mn2 && x != mn1) mn2 = x;
    }
    return mx2 - mn2;
}` },
  { id:"C41", source:"Company", num:41, day:1, category:"Math", title:"Loan EMI Calculator",
    statement:"Calculate monthly EMI given P, annual rate R, and tenure N months.",
    sample:"P=500000, R=7.5, N=60 -> 10013.05",
    approach:"r = R / (12 * 100); compute (1+r)^N via manual multiplication loop (no pow()).",
    code:`double calcEMI(double P, double R, int N) {
    double r = R / (12.0 * 100.0), f = 1.0;
    for (int i = 0; i < N; i++) f *= (1.0 + r);
    return (P * r * f) / (f - 1.0);
}` },
  { id:"C42", source:"Company", num:42, day:1, category:"Math", title:"Fibonacci in Reverse Order",
    statement:"Print first n Fibonacci terms in reverse order.",
    sample:"n=5 -> 3 2 1 1 0",
    approach:"Fill f[0..n-1] iteratively, print from n-1 down to 0.",
    code:`#include <stdio.h>
void revFib(int n) {
    long long f[100];
    if (n <= 0) return;
    f[0] = 0; if (n > 1) f[1] = 1;
    for (int i = 2; i < n; i++) f[i] = f[i - 1] + f[i - 2];
    for (int i = n - 1; i >= 0; i--) printf("%lld ", f[i]);
}` },
  { id:"C43", source:"Company", num:43, day:2, category:"Arrays", title:"Reverse an Array",
    statement:"Reverse an array in-place.",
    sample:"[1,4,3,2,6,5] -> [5,6,2,3,4,1]",
    approach:"Two pointers l=0, r=n-1 swapping until l >= r.",
    code:`void reverseArr(int a[], int n) {
    int l = 0, r = n - 1;
    while (l < r) { int t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }
}` },
  { id:"C44", source:"Company", num:44, day:2, category:"Strings", title:"Count Character Occurrence in String",
    statement:"Count occurrences of character c in string S.",
    sample:"\"geeksforgeeks\", 'e' -> 4",
    approach:"Single loop comparing s[i] == c.",
    code:`int countChar(const char *s, char c) {
    int cnt = 0;
    for (int i = 0; s[i]; i++) if (s[i] == c) cnt++;
    return cnt;
}` },
  { id:"C45", source:"Company", num:45, day:2, category:"Strings", title:"Repeated Substring Pattern",
    statement:"Check if string can be formed by repeating a substring multiple times.",
    sample:"\"abcabcabc\" -> true",
    approach:"Test divisors len of n (1..n/2): verify s[i] == s[i % len] for all i.",
    code:`int repeatedSubstringPattern(const char *s) {
    int n = 0; while (s[n]) n++;
    for (int len = 1; len <= n / 2; len++) {
        if (n % len != 0) continue;
        int ok = 1;
        for (int i = len; i < n; i++) if (s[i] != s[i % len]) { ok = 0; break; }
        if (ok) return 1;
    }
    return 0;
}` },
  { id:"C46", source:"Company", num:46, day:2, category:"Arrays", title:"Longest Consecutive Sequence",
    statement:"Find length of longest consecutive integer sequence in an unsorted array.",
    sample:"[1,94,93,1000,5,92,78] -> 3 (92,93,94)",
    approach:"Sort manually: skip duplicates (a[i]==a[i-1]), increment run if a[i]==a[i-1]+1 else reset to 1.",
    code:`int longestConsecutive(int a[], int n) {
    if (n == 0) return 0;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) continue;
        if (a[i] == a[i - 1] + 1) cur++;
        else cur = 1;
        if (cur > best) best = cur;
    }
    return best;
}` },
  { id:"C47", source:"Company", num:47, day:2, category:"Arrays", title:"Maximum Subarray Sum (Kadane)",
    statement:"Find contiguous subarray with largest sum.",
    sample:"[2,3,-8,7,-1,2,3] -> 11",
    approach:"cur = max(a[i], cur + a[i]); best = max(best, cur); initialized at a[0].",
    code:`long long maxSubarray(int a[], int n) {
    long long cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = (cur + a[i] > a[i]) ? cur + a[i] : a[i];
        if (cur > best) best = cur;
    }
    return best;
}` },
  { id:"C48", source:"Company", num:48, day:2, category:"Arrays", title:"Merge Arrays Replacing Duplicates with 0",
    statement:"Merge two arrays; repeated elements appear once and subsequent duplicates become 0.",
    sample:"[7,2,5,9] + [5,9,3,7,8] -> [7,2,5,9,0,3,8,0,0]",
    approach:"Concatenate into merged[], then check each element against earlier elements and zero out repeats.",
    code:`void mergeZeroDups(int a[], int n1, int b[], int n2, int out[]) {
    int total = n1 + n2;
    for (int i = 0; i < n1; i++) out[i] = a[i];
    for (int i = 0; i < n2; i++) out[n1 + i] = b[i];
    for (int i = 0; i < total; i++) {
        if (out[i] == 0) continue;
        for (int j = i + 1; j < total; j++) {
            if (out[j] == out[i]) out[j] = 0;
        }
    }
}` },
  { id:"C49", source:"Company", num:49, day:2, category:"Matrix", title:"Principal & Secondary Diagonal Sums",
    statement:"Find sums of both diagonals of an N x N matrix.",
    sample:"4x4 -> Principal: 16, Secondary: 20",
    approach:"Principal += mat[i][i]; Secondary += mat[i][n - 1 - i].",
    code:`#include <stdio.h>
void diagSums(int mat[][50], int n) {
    long long p = 0, s = 0;
    for (int i = 0; i < n; i++) { p += mat[i][i]; s += mat[i][n - 1 - i]; }
    printf("Principal: %lld\\nSecondary: %lld\\n", p, s);
}` },
  { id:"C50", source:"Company", num:50, day:2, category:"Strings", title:"Count Vowels & Consonants",
    statement:"Count vowels and consonants in a string (ignore spaces/non-letters).",
    sample:"\"geeks for geeks\" -> Vowels: 5, Consonants: 8",
    approach:"Check manual isAlpha(c); lowercase manually and check a,e,i,o,u.",
    code:`#include <stdio.h>
void countVC(const char *s) {
    int v = 0, c = 0;
    for (int i = 0; s[i]; i++) {
        char ch = s[i];
        if (ch >= 'A' && ch <= 'Z') ch += 32;
        if (ch >= 'a' && ch <= 'z') {
            if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u') v++; else c++;
        }
    }
    printf("Vowels: %d\\nConsonants: %d\\n", v, c);
}` },
  { id:"C51", source:"Company", num:51, day:2, category:"Strings", title:"Count Uppercase & Lowercase Characters",
    statement:"Count uppercase and lowercase letters in a string.",
    sample:"\"Introduction to Python\" -> Lower: 18, Upper: 2",
    approach:"Check 'a' <= c && c <= 'z' and 'A' <= c && c <= 'Z'.",
    code:`#include <stdio.h>
void countCase(const char *s) {
    int lo = 0, up = 0;
    for (int i = 0; s[i]; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') lo++;
        else if (s[i] >= 'A' && s[i] <= 'Z') up++;
    }
    printf("Lower: %d, Upper: %d\\n", lo, up);
}` },
  { id:"C52", source:"Company", num:52, day:2, category:"Strings", title:"Sort Numbers in '+' Expression",
    statement:"Sort numbers separated by '+' in non-decreasing order.",
    sample:"1+1+3+1+3 -> 1+1+1+3+3",
    approach:"Parse numbers between '+' into int nums[], sort manually, print joined by '+'.",
    code:`#include <stdio.h>
void sortPlusExpr(const char *s) {
    int nums[500], cnt = 0, i = 0;
    while (s[i]) {
        int v = 0;
        while (s[i] >= '0' && s[i] <= '9') { v = v * 10 + (s[i] - '0'); i++; }
        nums[cnt++] = v;
        if (s[i] == '+') i++;
    }
    for (i = 0; i < cnt - 1; i++)
        for (int j = 0; j < cnt - 1 - i; j++)
            if (nums[j] > nums[j + 1]) { int t = nums[j]; nums[j] = nums[j + 1]; nums[j + 1] = t; }
    for (i = 0; i < cnt; i++) { printf("%d", nums[i]); if (i + 1 < cnt) printf("+"); }
}` },
  { id:"C53", source:"Company", num:53, day:2, category:"Arrays", title:"Intersection of Two Arrays (Unique)",
    statement:"Print unique common elements between a[] and b[].",
    sample:"[1,2,1,3,1] & [3,1,3,4,1] -> {1, 3}",
    approach:"Sort both arrays manually, two-pointer scan skipping duplicates.",
    code:`#include <stdio.h>
void sArr(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
}
void intersection(int a[], int m, int b[], int n) {
    sArr(a, m); sArr(b, n);
    int i = 0, j = 0;
    while (i < m && j < n) {
        if (a[i] < b[j]) i++;
        else if (b[j] < a[i]) j++;
        else {
            printf("%d ", a[i]);
            int v = a[i];
            while (i < m && a[i] == v) i++;
            while (j < n && b[j] == v) j++;
        }
    }
}` },
  { id:"C54", source:"Company", num:54, day:5, category:"Math", title:"Very Big 11-Digit Number Generator & Sum",
    statement:"First digit D (0..9), count N (1 < N <= 1000), generate D0000000001..D0000000000+N and sum.",
    sample:"D=5, N=50 -> 2500000001275",
    approach:"O(1) formula in long long: N * (D * 10000000000LL) + N*(N+1)/2.",
    code:`#include <stdio.h>
long long bigSum(int D, int N) {
    long long base = (long long)D * 10000000000LL;
    return (long long)N * base + (long long)N * (N + 1) / 2;
}` },
  { id:"C55", source:"Company", num:55, day:5, category:"Strings", title:"Time in Words (12-Hour Format)",
    statement:"Convert hh:mm into English words ('five o' clock', 'quarter past five', 'twenty minutes to six').",
    sample:"6:24 -> twenty-four minutes past six",
    approach:"Lookup array of number words 1..29; handle m==0, 15, 30, 45, m<30, m>30.",
    code:`#include <stdio.h>
void timeInWords(int h, int m) {
    const char *w[] = {"","one","two","three","four","five","six","seven","eight","nine","ten",
      "eleven","twelve","thirteen","fourteen","quarter","sixteen","seventeen","eighteen","nineteen","twenty",
      "twenty-one","twenty-two","twenty-three","twenty-four","twenty-five","twenty-six","twenty-seven","twenty-eight","twenty-nine"};
    if (m == 0) printf("%s o' clock\\n", w[h]);
    else if (m == 15) printf("quarter past %s\\n", w[h]);
    else if (m == 30) printf("half past %s\\n", w[h]);
    else if (m == 45) printf("quarter to %s\\n", w[(h % 12) + 1]);
    else if (m < 30) printf("%s minute%s past %s\\n", w[m], m == 1 ? "" : "s", w[h]);
    else printf("%s minute%s to %s\\n", w[60 - m], (60 - m) == 1 ? "" : "s", w[(h % 12) + 1]);
}` },
  { id:"C56", source:"Company", num:56, day:2, category:"Strings", title:"Reverse Alphabets Preserving Special Chars",
    statement:"Reverse only a-zA-Z leaving special chars untouched.",
    sample:"\"Ab,c,de!$\" -> \"ed,c,bA!$\"",
    approach:"Identical to Basic #61: two pointers + manual isAlpha.",
    code:`int isAlpha(char c) { return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'); }
void reverseAlpha(char *s) {
    int l = 0, r = 0; while (s[r]) r++; r--;
    while (l < r) {
        if (!isAlpha(s[l])) l++;
        else if (!isAlpha(s[r])) r--;
        else { char t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
    }
}` },
  { id:"C57", source:"Company", num:57, day:5, category:"Struct / OOP Design", title:"Custom String Key-Value Indexer",
    statement:"Store and retrieve string values by string key; return 'Key Not Found' if absent.",
    sample:"store[\"Language\"] = \"C#\"",
    approach:"In pure C, implement struct KVStore with setVal() and getVal() using manual my_strcmp.",
    code:`typedef struct { char keys[100][50], vals[100][100]; int count; } KVStore;
int kvCmp(const char *a, const char *b) { int i=0; while(a[i]&&a[i]==b[i])i++; return a[i]-b[i]; }
void kvCpy(char *d, const char *s) { int i=0; while((d[i]=s[i])!='\\0')i++; }
void setVal(KVStore *st, const char *k, const char *v) {
    for (int i = 0; i < st->count; i++)
        if (kvCmp(st->keys[i], k) == 0) { kvCpy(st->vals[i], v); return; }
    kvCpy(st->keys[st->count], k); kvCpy(st->vals[st->count], v); st->count++;
}
const char* getVal(const KVStore *st, const char *k) {
    for (int i = 0; i < st->count; i++)
        if (kvCmp(st->keys[i], k) == 0) return st->vals[i];
    return "Key Not Found";
}` },
  { id:"C58", source:"Company", num:58, day:5, category:"Strings", title:"Number (1 to 9999) in English Words",
    statement:"Print English word representation of an integer in [1, 9999].",
    sample:"512 -> Five Hundred Twelve",
    approach:"Lookup tables ones[20], tens[10]; process thousands, hundreds, and last two digits.",
    code:`#include <stdio.h>
void numberToWords(int n) {
    const char *ones[] = {"","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
      "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"};
    const char *tens[] = {"","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"};
    if (n >= 1000) { printf("%s Thousand ", ones[n / 1000]); n %= 1000; }
    if (n >= 100)  { printf("%s Hundred ", ones[n / 100]); n %= 100; }
    if (n >= 20)   { printf("%s ", tens[n / 10]); n %= 10; }
    if (n > 0)     printf("%s", ones[n]);
}` },
  { id:"C59", source:"Company", num:59, day:2, category:"Strings", title:"Strong Password Validator",
    statement:"Check >= 8 chars, >= 1 uppercase, >= 1 digit, >= 1 special char (@,#,$,%,&,*,!).",
    sample:"\"Abc@1234\" -> Valid Password",
    approach:"Single loop tracking 4 boolean flags and length counter without <ctype.h>.",
    code:`const char* checkPassword(const char *s) {
    int len = 0, up = 0, dig = 0, sp = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i]; len++;
        if (c >= 'A' && c <= 'Z') up = 1;
        else if (c >= '0' && c <= '9') dig = 1;
        else if (c=='@'||c=='#'||c=='$'||c=='%'||c=='&'||c=='*'||c=='!') sp = 1;
    }
    return (len >= 8 && up && dig && sp) ? "Valid Password" : "Invalid Password";
}` },
  { id:"C60", source:"Company", num:60, day:2, category:"Arrays", title:"Maximum Product Subarray",
    statement:"Find contiguous subarray with maximum product (handles negatives and zeros).",
    sample:"[-2,3,-4] -> 24 | [-2,0,-1] -> 0",
    approach:"Track both maxP and minP; swap them when a[i] < 0.",
    code:`long long maxProduct(int a[], int n) {
    long long mx = a[0], mn = a[0], ans = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < 0) { long long t = mx; mx = mn; mn = t; }
        mx = (a[i] > mx * a[i]) ? a[i] : mx * a[i];
        mn = (a[i] < mn * a[i]) ? a[i] : mn * a[i];
        if (mx > ans) ans = mx;
    }
    return ans;
}` },
  { id:"C61", source:"Company", num:61, day:2, category:"Matrix", title:"Row with Maximum 1s (Sorted Matrix)",
    statement:"Find smallest 0-based row index with max 1s in row-wise sorted binary matrix.",
    sample:"[[0,0,1,1],[0,1,1,1],[0,0,0,1]] -> 1",
    approach:"Top-right staircase walk in O(R + C).",
    code:`int rowWithMax1s(int mat[][100], int R, int C) {
    int r = 0, c = C - 1, best = -1;
    while (r < R && c >= 0) {
        if (mat[r][c] == 1) { best = r; c--; } else r++;
    }
    return best;
}` },
  { id:"C62", source:"Company", num:62, day:4, category:"Arrays", title:"Trapping Rain Water (Two Pointers)",
    statement:"Calculate trapped rainwater using the two-pointer approach.",
    sample:"[4,2,0,3,2,5] -> 9",
    approach:"Same as DSA #33: l, r, lMax, rMax in O(n), O(1).",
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
  { id:"C63", source:"Company", num:63, day:1, category:"Patterns", title:"Concentric Alphabet Square",
    statement:"First/last rows & cols contain row number; interior rings filled with A, B, C...",
    sample:"N=7",
    approach:"If on border print i+1; else d = min(i, j, n-1-i, n-1-j), print 'A' + (d - 1).",
    code:`#include <stdio.h>
void concentricAlpha(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) printf("%d ", i + 1);
            else {
                int d = i < j ? i : j;
                if (n - 1 - i < d) d = n - 1 - i;
                if (n - 1 - j < d) d = n - 1 - j;
                printf("%c ", 'A' + (d - 1));
            }
        }
        printf("\\n");
    }
}` },
  { id:"C64", source:"Company", num:64, day:2, category:"Arrays", title:"Move All 0s to End (In-Place)",
    statement:"Move all 0s to the end preserving relative order of non-zero elements in-place.",
    sample:"[0,1,0,3,12] -> [1,3,12,0,0]",
    approach:"Write pointer w=0; swap a[w++] with a[i] whenever a[i] != 0.",
    code:`void moveZeroes(int a[], int n) {
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] != 0) { int t = a[w]; a[w] = a[i]; a[i] = t; w++; }
    }
}` },
  { id:"C65", source:"Company", num:65, day:2, category:"Strings", title:"Longest Substring Without Repeating Chars",
    statement:"Find length of longest substring with all unique characters.",
    sample:"\"pwwkew\" -> 3",
    approach:"Array last[256] initialized to -1; advance window start = max(start, last[c] + 1).",
    code:`int lengthOfLongestSubstring(const char *s) {
    int last[256], start = 0, best = 0;
    for (int i = 0; i < 256; i++) last[i] = -1;
    for (int i = 0; s[i]; i++) {
        unsigned char c = (unsigned char)s[i];
        if (last[c] >= start) start = last[c] + 1;
        last[c] = i;
        if (i - start + 1 > best) best = i - start + 1;
    }
    return best;
}` },
  { id:"C66", source:"Company", num:66, day:1, category:"Number Systems & Bits", title:"Count Set Bits (Brian Kernighan)",
    statement:"Count 1-bits in an unsigned integer using Brian Kernighan's algorithm.",
    sample:"n=11 (1011) -> 3",
    approach:"Loop while (n > 0) { n &= (n - 1); count++; }.",
    code:`int countSetBits(unsigned int n) {
    int cnt = 0;
    while (n > 0) { n &= (n - 1); cnt++; }
    return cnt;
}` },
  { id:"C67", source:"Company", num:67, day:2, category:"Strings", title:"String to Integer (myAtoi)",
    statement:"Implement myAtoi ignoring leading spaces, handling +/-, stopping at non-digit, clamping to 32-bit int.",
    sample:"\" -42\" -> -42 | \" +00123abc\" -> 123",
    approach:"Accumulate in long long; clamp against MY_INT_MAX and MY_INT_MIN during the loop.",
    code:`#define MY_MAX 2147483647
#define MY_MIN (-2147483647 - 1)
int myAtoi(const char *s) {
    int i = 0, sign = 1;
    while (s[i] == ' ') i++;
    if (s[i] == '-' || s[i] == '+') { if (s[i] == '-') sign = -1; i++; }
    long long res = 0;
    while (s[i] >= '0' && s[i] <= '9') {
        res = res * 10 + (s[i] - '0');
        if (sign == 1 && res >= MY_MAX) return MY_MAX;
        if (sign == -1 && -res <= MY_MIN) return MY_MIN;
        i++;
    }
    return (int)(sign * res);
}` },
  { id:"C68", source:"Company", num:68, day:2, category:"Arrays & Hashing", title:"Subarray Sum Equals K",
    statement:"Count total contiguous subarrays whose sum equals k.",
    sample:"[1,-1,0], k=0 -> 3",
    approach:"Prefix sum + manual open-addressing hash table in O(n).",
    code:`#define HS 4099
typedef struct { long long key; int val, used; } HN;
int hfn(long long k) { long long h = k % HS; return (int)(h < 0 ? h + HS : h); }
void hadd(HN t[], long long k, int d) {
    int i = hfn(k);
    while (t[i].used && t[i].key != k) i = (i + 1) % HS;
    if (!t[i].used) { t[i].used = 1; t[i].key = k; t[i].val = 0; }
    t[i].val += d;
}
int hget(HN t[], long long k) {
    int i = hfn(k);
    while (t[i].used) { if (t[i].key == k) return t[i].val; i = (i + 1) % HS; }
    return 0;
}
int subarraySumK(int a[], int n, long long k) {
    HN t[HS] = {0}; hadd(t, 0, 1);
    long long pref = 0; int cnt = 0;
    for (int i = 0; i < n; i++) { pref += a[i]; cnt += hget(t, pref - k); hadd(t, pref, 1); }
    return cnt;
}` },
  { id:"C69", source:"Company", num:69, day:2, category:"Greedy", title:"Minimum Moves to Make Any Two Equal",
    statement:"Each move increments/decrements an element by 1. Return min moves to make any two elements equal.",
    sample:"[1,3,5,2] -> 1 | [10,20,30] -> 10",
    approach:"Sort manually; answer is min_{i} (a[i+1] - a[i]).",
    code:`int minMoves(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
    int best = a[1] - a[0];
    for (int i = 1; i < n - 1; i++) if (a[i + 1] - a[i] < best) best = a[i + 1] - a[i];
    return best;
}` }
];
