window.PREP_BASIC = [
  { id:"B1", source:"Basic", num:1, day:1, category:"Basic Logic", title:"Factorial (Iterative & Recursive)",
    statement:"Find the factorial of a given integer using both iterative and recursive functions.",
    sample:"Input: 5\nOutput: 120",
    approach:"Use unsigned long long (safe up to 20!). Base case n <= 1 returns 1.",
    code:`#include <stdio.h>
unsigned long long factIter(int n) {
    unsigned long long f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}
unsigned long long factRec(int n) {
    if (n <= 1) return 1;
    return (unsigned long long)n * factRec(n - 1);
}
int main() {
    int n;
    scanf("%d", &n);
    printf("Iter: %llu\\nRec: %llu\\n", factIter(n), factRec(n));
    return 0;
}` },
  { id:"B2", source:"Basic", num:2, day:1, category:"Basic Logic", title:"Sum of Digits (Iterative & Recursive)",
    statement:"Find the sum of digits of a given integer iteratively and recursively.",
    sample:"Input: 458\nOutput: 17",
    approach:"Handle negative n manually (`if (n < 0) n = -n;`), then sum `n % 10` and divide by 10.",
    code:`#include <stdio.h>
int sumIter(int n) {
    if (n < 0) n = -n;
    int s = 0;
    while (n > 0) { s += n % 10; n /= 10; }
    return s;
}
int sumRec(int n) {
    if (n < 0) n = -n;
    if (n == 0) return 0;
    return (n % 10) + sumRec(n / 10);
}
int main() {
    int n; scanf("%d", &n);
    printf("Iter: %d\\nRec: %d\\n", sumIter(n), sumRec(n));
    return 0;
}` },
  { id:"B3", source:"Basic", num:3, day:1, category:"Basic Logic", title:"Count Odd & Even Digits",
    statement:"Count total odd digits and total even digits in a given number.",
    sample:"Input: 12340\nOutput: Even = 3, Odd = 2",
    approach:"Special-case n == 0 (1 even, 0 odd). Extract d = n % 10 and check (d & 1).",
    code:`#include <stdio.h>
int main() {
    long long n;
    scanf("%lld", &n);
    if (n < 0) n = -n;
    int odd = 0, even = 0;
    if (n == 0) even = 1;
    while (n > 0) {
        int d = (int)(n % 10);
        if (d & 1) odd++; else even++;
        n /= 10;
    }
    printf("Even = %d, Odd = %d\\n", even, odd);
    return 0;
}` },
  { id:"B4", source:"Basic", num:4, day:1, category:"Basic Logic", title:"Odd or Even Without % Operator",
    statement:"Determine whether a number is Odd or Even without using the % operator.",
    sample:"Input: 17\nOutput: Odd",
    approach:"Use bitwise AND `(n & 1)` or `(n / 2) * 2 == n`.",
    code:`#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n & 1) printf("Odd\\n");
    else printf("Even\\n");
    return 0;
}` },
  { id:"B5", source:"Basic", num:5, day:1, category:"Basic Logic", title:"Prime Numbers Between Range",
    statement:"Print all prime numbers between user-entered L and R.",
    sample:"Input: 10 20\nOutput: 11 13 17 19",
    approach:"Check divisors from i = 2 while i * i <= x. Skip x < 2.",
    code:`#include <stdio.h>
int isPrime(int x) {
    if (x < 2) return 0;
    for (int i = 2; (long long)i * i <= x; i++) {
        if (x % i == 0) return 0;
    }
    return 1;
}
int main() {
    int L, R;
    scanf("%d %d", &L, &R);
    for (int x = L; x <= R; x++) {
        if (isPrime(x)) printf("%d ", x);
    }
    printf("\\n");
    return 0;
}` },
  { id:"B6", source:"Basic", num:6, day:1, category:"Basic Logic", title:"Armstrong Number Check",
    statement:"Check whether a given number is an Armstrong number (sum of k-th powers of its k digits equals n).",
    sample:"Input: 153\nOutput: Armstrong",
    approach:"Count digits k, then multiply using manual integer ipow(d, k) — never float pow()!",
    code:`#include <stdio.h>
long long ipow(int b, int e) {
    long long r = 1;
    while (e-- > 0) r *= b;
    return r;
}
int isArmstrong(int n) {
    if (n < 0) return 0;
    int t = n, k = (n == 0) ? 1 : 0;
    while (t > 0) { k++; t /= 10; }
    long long sum = 0; t = n;
    while (t > 0) { sum += ipow(t % 10, k); t /= 10; }
    return sum == n;
}
int main() {
    int n; scanf("%d", &n);
    printf(isArmstrong(n) ? "Armstrong\\n" : "Not Armstrong\\n");
    return 0;
}` },
  { id:"B7", source:"Basic", num:7, day:1, category:"Basic Logic", title:"Max, Min, Average (No Array)",
    statement:"Read n and then n numbers from user without storing them in an array; output Max, Min, Average.",
    sample:"Input: n=3 -> 10 5 15\nOutput: Max=15, Min=5, Avg=10.00",
    approach:"Read first value to initialize max = min = sum = x, then loop n - 1 times.",
    code:`#include <stdio.h>
int main() {
    int n;
    scanf("%d", &n);
    if (n <= 0) return 0;
    double x, mx, mn, sum;
    scanf("%lf", &x);
    mx = mn = sum = x;
    for (int i = 1; i < n; i++) {
        scanf("%lf", &x);
        if (x > mx) mx = x;
        if (x < mn) mn = x;
        sum += x;
    }
    printf("Max=%.2f, Min=%.2f, Avg=%.2f\\n", mx, mn, sum / n);
    return 0;
}` },
  { id:"B8", source:"Basic", num:8, day:1, category:"Basic Logic", title:"Clock Hour & Minute Hand Angle",
    statement:"Calculate the minimum angle between hour and minute hands given hours and minutes.",
    sample:"Input: 3 30\nOutput: 75.00",
    approach:"ang = 30*(h%12) + 0.5*m - 6*m. Take manual abs and min(ang, 360 - ang).",
    code:`#include <stdio.h>
double clockAngle(int h, int m) {
    h %= 12;
    double ang = 30.0 * h + 0.5 * m - 6.0 * m;
    if (ang < 0.0) ang = -ang;
    if (ang > 180.0) ang = 360.0 - ang;
    return ang;
}
int main() {
    int h, m; scanf("%d %d", &h, &m);
    printf("%.2f\\n", clockAngle(h, m));
    return 0;
}` },
  { id:"B9", source:"Basic", num:9, day:1, category:"Basic Logic", title:"Power a^b Without * or pow()",
    statement:"Compute a^b without using built-in power or multiplication operators.",
    sample:"Input: a=2, b=5\nOutput: 32",
    approach:"Implement multiply(x, y) via repeated addition, then multiply b times.",
    code:`#include <stdio.h>
long long mulAdd(long long x, long long y) {
    long long r = 0;
    for (long long i = 0; i < y; i++) r += x;
    return r;
}
long long powerNoMul(int a, int b) {
    long long res = 1;
    for (int i = 0; i < b; i++) res = mulAdd(res, a);
    return res;
}
int main() {
    int a, b; scanf("%d %d", &a, &b);
    printf("%lld\\n", powerNoMul(a, b));
    return 0;
}` },
  { id:"B10", source:"Basic", num:10, day:1, category:"Basic Logic", title:"Quotient & Remainder Without / or %",
    statement:"Divide the bigger number by the smaller number without using / or %.",
    sample:"Input: 17 5\nOutput: Q=3, R=2",
    approach:"Ensure big >= small (swap if needed), repeatedly subtract big -= small while big >= small.",
    code:`#include <stdio.h>
int main() {
    int a, b; scanf("%d %d", &a, &b);
    if (a < b) { int t = a; a = b; b = t; }
    if (b == 0) { printf("Division by zero\\n"); return 0; }
    int q = 0;
    while (a >= b) { a -= b; q++; }
    printf("Q=%d, R=%d\\n", q, a);
    return 0;
}` },
  { id:"B11", source:"Basic", num:11, day:1, category:"Basic Logic", title:"Ugly Number Check",
    statement:"An ugly number is a positive integer whose only prime factors are 2, 3, and 5.",
    sample:"Input: 6 -> true | Input: 14 -> false",
    approach:"If n <= 0 return 0. Divide out 2, 3, and 5 in while loops, then check n == 1.",
    code:`#include <stdio.h>
int isUgly(int n) {
    if (n <= 0) return 0;
    while (n % 2 == 0) n /= 2;
    while (n % 3 == 0) n /= 3;
    while (n % 5 == 0) n /= 5;
    return n == 1;
}
int main() {
    int n; scanf("%d", &n);
    printf(isUgly(n) ? "true\\n" : "false\\n");
    return 0;
}` },
  { id:"B12", source:"Basic", num:12, day:1, category:"Basic Logic", title:"Kaprekar Number Check",
    statement:"A non-negative integer whose square can be split into two parts (right > 0) summing to the original number.",
    sample:"Input: 45 (45^2 = 2025 -> 20 + 25 = 45)\nOutput: Kaprekar",
    approach:"Loop pow10 = 10, 100... while pow10 <= sq; check right > 0 && left + right == n (n == 1 is true).",
    code:`#include <stdio.h>
int isKaprekar(long long n) {
    if (n == 1) return 1;
    long long sq = n * n, p = 10;
    while (p <= sq) {
        long long right = sq % p, left = sq / p;
        if (right > 0 && left + right == n) return 1;
        p *= 10;
    }
    return 0;
}
int main() {
    long long n; scanf("%lld", &n);
    printf(isKaprekar(n) ? "Kaprekar\\n" : "Not Kaprekar\\n");
    return 0;
}` },
  { id:"B13", source:"Basic", num:13, day:1, category:"Basic Logic", title:"Automorphic Number Check",
    statement:"A number whose square ends with the same digits as the number itself.",
    sample:"Input: 76 (76^2 = 5776)\nOutput: Automorphic",
    approach:"Compare n % 10 == sq % 10 while n > 0, dividing both by 10.",
    code:`#include <stdio.h>
int isAutomorphic(long long n) {
    if (n < 0) return 0;
    long long sq = n * n;
    while (n > 0) {
        if (n % 10 != sq % 10) return 0;
        n /= 10; sq /= 10;
    }
    return 1;
}
int main() {
    long long n; scanf("%lld", &n);
    printf(isAutomorphic(n) ? "Automorphic\\n" : "Not Automorphic\\n");
    return 0;
}` },
  { id:"B14", source:"Basic", num:14, day:1, category:"Basic Logic", title:"Pronic Number Check",
    statement:"Check if N = k * (k + 1) for some non-negative integer k.",
    sample:"Input: 6 (2*3)\nOutput: Pronic",
    approach:"Loop `for (long long k = 0; k*(k+1) <= n; k++) if (k*(k+1) == n) return 1;`.",
    code:`#include <stdio.h>
int isPronic(long long n) {
    for (long long k = 0; k * (k + 1) <= n; k++) {
        if (k * (k + 1) == n) return 1;
    }
    return 0;
}
int main() {
    long long n; scanf("%lld", &n);
    printf(isPronic(n) ? "Pronic\\n" : "Not Pronic\\n");
    return 0;
}` },
  { id:"B15", source:"Basic", num:15, day:1, category:"Basic Logic", title:"Chocolate & Wrapper Exchange",
    statement:"Given n rupees, m price per chocolate, and k wrappers per free chocolate, find max chocolates eaten.",
    sample:"Input: n=15, m=1, k=3\nOutput: 22",
    approach:"choc = n / m; wrap = choc; while (wrap >= k) { ex = wrap/k; choc += ex; wrap = wrap%k + ex; }.",
    code:`#include <stdio.h>
int maxChocolates(int n, int m, int k) {
    int choc = n / m, wrap = choc;
    while (wrap >= k) {
        int extra = wrap / k;
        choc += extra;
        wrap = (wrap % k) + extra;
    }
    return choc;
}
int main() {
    int n, m, k; scanf("%d %d %d", &n, &m, &k);
    printf("%d\\n", maxChocolates(n, m, k));
    return 0;
}` },
  { id:"B16", source:"Basic", num:16, day:1, category:"Number Systems & Bits", title:"Decimal to BCD",
    statement:"Convert a Decimal integer into Binary Coded Decimal (4 bits per digit).",
    sample:"Input: 25\nOutput: 0010 0101",
    approach:"Extract digits in reverse into an array, then print 4 bits `(d >> b) & 1` for each digit.",
    code:`#include <stdio.h>
int main() {
    int n, digs[20], len = 0;
    scanf("%d", &n);
    if (n == 0) digs[len++] = 0;
    while (n > 0) { digs[len++] = n % 10; n /= 10; }
    for (int i = len - 1; i >= 0; i--) {
        for (int b = 3; b >= 0; b--) printf("%d", (digs[i] >> b) & 1);
        if (i > 0) printf(" ");
    }
    printf("\\n");
    return 0;
}` },
  { id:"B17", source:"Basic", num:17, day:1, category:"Number Systems & Bits", title:"Binary to Decimal",
    statement:"Convert a Binary number to Decimal.",
    sample:"Input: 10110\nOutput: 22",
    approach:"Read as char array; accumulate `ans = ans * 2 + (s[i] - '0')`.",
    code:`#include <stdio.h>
int main() {
    char bin[65];
    scanf("%64s", bin);
    long long dec = 0;
    for (int i = 0; bin[i]; i++) dec = dec * 2 + (bin[i] - '0');
    printf("%lld\\n", dec);
    return 0;
}` },
  { id:"B18", source:"Basic", num:18, day:1, category:"Number Systems & Bits", title:"Octal to Hexadecimal",
    statement:"Convert an Octal number into Hexadecimal.",
    sample:"Input: 17\nOutput: F",
    approach:"Convert Octal -> Decimal (Horner base 8), then Decimal -> Hex (base 16 remainder array).",
    code:`#include <stdio.h>
int main() {
    char oct[65], hex[65];
    scanf("%64s", oct);
    unsigned long long dec = 0;
    for (int i = 0; oct[i]; i++) dec = dec * 8 + (oct[i] - '0');
    if (dec == 0) { printf("0\\n"); return 0; }
    int len = 0;
    while (dec > 0) {
        int r = (int)(dec % 16);
        hex[len++] = (r < 10) ? ('0' + r) : ('A' + r - 10);
        dec /= 16;
    }
    for (int i = len - 1; i >= 0; i--) putchar(hex[i]);
    putchar('\\n');
    return 0;
}` },
  { id:"B19", source:"Basic", num:19, day:1, category:"Number Systems & Bits", title:"Hexadecimal to Octal",
    statement:"Convert a Hexadecimal number into Octal.",
    sample:"Input: 1A\nOutput: 32",
    approach:"Convert Hex -> Decimal (map '0'..'9', 'A'..'F'), then Decimal -> Octal.",
    code:`#include <stdio.h>
int hexVal(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return c - 'a' + 10;
}
int main() {
    char hex[65]; int oct[65], len = 0;
    scanf("%64s", hex);
    unsigned long long dec = 0;
    for (int i = 0; hex[i]; i++) dec = dec * 16 + hexVal(hex[i]);
    if (dec == 0) { printf("0\\n"); return 0; }
    while (dec > 0) { oct[len++] = (int)(dec % 8); dec /= 8; }
    for (int i = len - 1; i >= 0; i--) printf("%d", oct[i]);
    printf("\\n");
    return 0;
}` },
  { id:"B20", source:"Basic", num:20, day:1, category:"Number Systems & Bits", title:"Decimal <-> Octal",
    statement:"Convert a Decimal number to Octal and vice versa.",
    sample:"Input: 25 <-> 31",
    approach:"Repeated % 8 / 8 for Dec->Oct; Horner base-8 multiplication for Oct->Dec.",
    code:`#include <stdio.h>
void decToOct(long long n) {
    int out[64], len = 0;
    if (n == 0) out[len++] = 0;
    while (n > 0) { out[len++] = (int)(n % 8); n /= 8; }
    for (int i = len - 1; i >= 0; i--) printf("%d", out[i]);
    printf("\\n");
}
long long octToDec(const char *s) {
    long long res = 0;
    for (int i = 0; s[i]; i++) res = res * 8 + (s[i] - '0');
    return res;
}
int main() {
    decToOct(25);
    printf("%lld\\n", octToDec("31"));
    return 0;
}` },
  { id:"B21", source:"Basic", num:21, day:1, category:"Number Systems & Bits", title:"Decimal <-> Hexadecimal",
    statement:"Convert a Decimal number to Hexadecimal and vice versa.",
    sample:"Input: 255 <-> FF",
    approach:"Map remainders 10..15 to 'A'..'F' manually without sprintf.",
    code:`#include <stdio.h>
void decToHex(long long n) {
    char out[64]; int len = 0;
    if (n == 0) out[len++] = '0';
    while (n > 0) {
        int r = (int)(n % 16);
        out[len++] = (r < 10) ? ('0' + r) : ('A' + r - 10);
        n /= 16;
    }
    for (int i = len - 1; i >= 0; i--) putchar(out[i]);
    putchar('\\n');
}
long long hexToDec(const char *s) {
    long long res = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        int v = (c >= '0' && c <= '9') ? (c - '0') : ((c >= 'A' && c <= 'F') ? (c - 'A' + 10) : (c - 'a' + 10));
        res = res * 16 + v;
    }
    return res;
}
int main() {
    decToHex(255);
    printf("%lld\\n", hexToDec("FF"));
    return 0;
}` },
  { id:"B22", source:"Basic", num:22, day:1, category:"Number Systems & Bits", title:"Bit Distance Without Binary Conversion",
    statement:"Count how many bits differ between two integers without converting them into binary.",
    sample:"Input: 10, 18\nOutput: 2",
    approach:"XOR the numbers `x = a ^ b`, then count set bits via Brian Kernighan `while (x) { x &= (x - 1); cnt++; }`.",
    code:`#include <stdio.h>
int bitDistance(unsigned int a, unsigned int b) {
    unsigned int x = a ^ b;
    int cnt = 0;
    while (x > 0) { x &= (x - 1); cnt++; }
    return cnt;
}
int main() {
    unsigned int a, b; scanf("%u %u", &a, &b);
    printf("%d\\n", bitDistance(a, b));
    return 0;
}` },
  { id:"B23", source:"Basic", num:23, day:1, category:"Number Systems & Bits", title:"Nth Digit of Infinite Sequence",
    statement:"Return the n-th digit of [1, 2, 3, ..., 10, 11, ...].",
    sample:"Input: n = 11\nOutput: 0",
    approach:"Subtract blocks of 9*1, 90*2, 900*3... to locate the exact number and digit offset in O(log10 n).",
    code:`#include <stdio.h>
int findNthDigit(long long n) {
    long long len = 1, count = 9, start = 1;
    while (n > len * count) {
        n -= len * count;
        len++; count *= 10; start *= 10;
    }
    long long num = start + (n - 1) / len;
    int idx = (int)((n - 1) % len);
    long long div = 1;
    for (int i = 0; i < len - 1 - idx; i++) div *= 10;
    return (int)((num / div) % 10);
}
int main() {
    long long n; scanf("%lld", &n);
    printf("%d\\n", findNthDigit(n));
    return 0;
}` },
  { id:"B24", source:"Basic", num:24, day:1, category:"Patterns", title:"Number Triangle Pattern",
    statement:"Print increasing number rows: 1 / 1 2 / 1 2 3 / 1 2 3 4.",
    sample:"Input: 4",
    approach:"Outer loop i=1..n, inner loop j=1..i printing j.",
    code:`#include <stdio.h>
int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}` },
  { id:"B25", source:"Basic", num:25, day:1, category:"Patterns", title:"Inverted Star Pyramid",
    statement:"Print inverted pyramid of stars (9, 7, 5, 3, 1).",
    sample:"Input: 5",
    approach:"Row i from n down to 1: print n-i spaces, then 2*i-1 stars.",
    code:`#include <stdio.h>
int main() {
    int n = 5;
    for (int i = n; i >= 1; i--) {
        for (int s = 0; s < n - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}` },
  { id:"B26", source:"Basic", num:26, day:1, category:"Patterns", title:"Hollow Inverted Pyramid Gap",
    statement:"Full top row of stars, then symmetric left/right wings separated by growing odd spaces.",
    sample:"Input: 5",
    approach:"Row 0 prints 2*n-1 stars; row i>=1 prints n-i stars, 2*i-1 spaces, n-i stars.",
    code:`#include <stdio.h>
int main() {
    int n = 5;
    for (int j = 0; j < 2 * n - 1; j++) printf("*");
    printf("\\n");
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < n - i; j++) printf("*");
        for (int j = 0; j < 2 * i - 1; j++) printf(" ");
        for (int j = 0; j < n - i; j++) printf("*");
        printf("\\n");
    }
    return 0;
}` },
  { id:"B27", source:"Basic", num:27, day:1, category:"Patterns", title:"Concentric Number Square",
    statement:"For n=4, print 7x7 square with outer ring 4 down to center 1.",
    sample:"Input: 4",
    approach:"Value at (i, j) is n - min(i, j, size-1-i, size-1-j).",
    code:`#include <stdio.h>
int main() {
    int n = 4, size = 2 * n - 1;
    for (int i = 0; i < size; i++) {
        for (int j = 0; j < size; j++) {
            int d = i < j ? i : j;
            if (size - 1 - i < d) d = size - 1 - i;
            if (size - 1 - j < d) d = size - 1 - j;
            printf("%d ", n - d);
        }
        printf("\\n");
    }
    return 0;
}` },
  { id:"B28", source:"Basic", num:28, day:1, category:"Patterns", title:"Odd Number Star Symmetric Pattern",
    statement:"Print 1 / 1 * 1 / 1 * 3 * 1 / 1 * 3 * 5 * 3 * 1.",
    sample:"Input: 4",
    approach:"Print ascending odds 1..2*i+1 then descending 2*i-1..1 separated by ' * '.",
    code:`#include <stdio.h>
int main() {
    int n = 4;
    for (int i = 0; i < n; i++) {
        for (int k = 0; k <= i; k++) {
            printf("%d", 2 * k + 1);
            if (i > 0) printf(" * ");
        }
        for (int k = i - 1; k >= 0; k--) {
            printf("%d", 2 * k + 1);
            if (k > 0) printf(" * ");
        }
        printf("\\n");
    }
    return 0;
}` },
  { id:"B29", source:"Basic", num:29, day:1, category:"Patterns", title:"Box with X Inside",
    statement:"Top & bottom rows full stars, interior rows print stars on main and anti-diagonals.",
    sample:"Input: 7",
    approach:"Print '*' if i==0 || i==n-1 || i==j || i+j==n-1, else space.",
    code:`#include <stdio.h>
int main() {
    int n = 7;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || i == j || i + j == n - 1) printf("* ");
            else printf("  ");
        }
        printf("\\n");
    }
    return 0;
}` },
  { id:"B30", source:"Basic", num:30, day:2, category:"Arrays", title:"Sum of Even Numbers in 1D Array",
    statement:"Find the sum of all even integers in a 1D array.",
    sample:"Input: [1, 2, 3, 4] -> 6",
    approach:"Loop i=0..n-1: if ((a[i] & 1) == 0) sum += a[i];",
    code:`#include <stdio.h>
int main() {
    int n, a[1000]; scanf("%d", &n);
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        if ((a[i] & 1) == 0) sum += a[i];
    }
    printf("%lld\\n", sum);
    return 0;
}` },
  { id:"B31", source:"Basic", num:31, day:2, category:"Arrays", title:"Insert Element at Specific Position (In-Place)",
    statement:"Insert an element at a user-specified position without creating a second array.",
    sample:"[10, 20, 30], pos=1, val=99 -> [10, 99, 20, 30]",
    approach:"Shift right from i = n down to pos + 1, place a[pos] = val, increment n.",
    code:`#include <stdio.h>
int main() {
    int a[100] = {10, 20, 30}, n = 3, pos = 1, val = 99;
    for (int i = n; i > pos; i--) a[i] = a[i - 1];
    a[pos] = val;
    n++;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}` },
  { id:"B32", source:"Basic", num:32, day:2, category:"Arrays", title:"Delete Element From Array (In-Place)",
    statement:"Delete user-specified element without a second array; print 'Element is not found' if missing.",
    sample:"[10, 20, 30], key=20 -> [10, 30]",
    approach:"Find index of key. If -1 print message; else shift left from idx to n-2 and n--.",
    code:`#include <stdio.h>
int main() {
    int a[100] = {10, 20, 30}, n = 3, key = 20, idx = -1;
    for (int i = 0; i < n; i++) if (a[i] == key) { idx = i; break; }
    if (idx == -1) { printf("Element is not found\\n"); return 0; }
    for (int i = idx; i < n - 1; i++) a[i] = a[i + 1];
    n--;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}` },
  { id:"B33", source:"Basic", num:33, day:2, category:"Arrays", title:"Recursive Array Search",
    statement:"Check whether m is present in array a[] using recursion only.",
    sample:"[4, 7, 2], m=7 -> 1",
    approach:"Pass size n (or use helper with idx) and recurse: if (a[0] == m) return 1; return search(a + 1, n - 1, m);",
    code:`#include <stdio.h>
int isInArrayRec(int a[], int n, int m) {
    if (n <= 0) return 0;
    if (a[0] == m) return 1;
    return isInArrayRec(a + 1, n - 1, m);
}
int main() {
    int a[] = {4, 7, 2};
    printf("%d\\n", isInArrayRec(a, 3, 7));
    return 0;
}` },
  { id:"B35", source:"Basic", num:35, day:2, category:"Arrays", title:"Rotate Array Right by K Steps",
    statement:"Rotate nums[] to the right by k non-negative steps in-place.",
    sample:"[1,2,3,4,5,6,7], k=3 -> [5,6,7,1,2,3,4]",
    approach:"k %= n; reverse [0..n-1], reverse [0..k-1], reverse [k..n-1].",
    code:`#include <stdio.h>
void rev(int a[], int l, int r) {
    while (l < r) { int t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }
}
void rotateRight(int a[], int n, int k) {
    if (n <= 1) return;
    k %= n;
    rev(a, 0, n - 1);
    rev(a, 0, k - 1);
    rev(a, k, n - 1);
}
int main() {
    int a[] = {1,2,3,4,5,6,7};
    rotateRight(a, 7, 3);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}` },
  { id:"B36", source:"Basic", num:36, day:2, category:"Arrays", title:"Minimize Rearranged Digits (No Leading Zero)",
    statement:"Rearrange digits of num (keeping sign) to minimize value with no leading zero.",
    sample:"310 -> 103",
    approach:"Count digit frequencies 0..9. If positive, pick smallest non-zero digit first then 0..9; if negative, descending 9..0.",
    code:`#include <stdio.h>
long long smallestNumber(long long num) {
    if (num == 0) return 0;
    int neg = (num < 0), cnt[10] = {0};
    if (neg) num = -num;
    while (num > 0) { cnt[num % 10]++; num /= 10; }
    long long res = 0;
    if (!neg) {
        for (int d = 1; d <= 9; d++) if (cnt[d]) { res = d; cnt[d]--; break; }
        for (int d = 0; d <= 9; d++) while (cnt[d]--) res = res * 10 + d;
        return res;
    }
    for (int d = 9; d >= 0; d--) while (cnt[d]--) res = res * 10 + d;
    return -res;
}
int main() {
    printf("%lld\\n", smallestNumber(310));
    return 0;
}` },
  { id:"B37", source:"Basic", num:37, day:2, category:"Arrays", title:"Count Pairs with Sum Equal to K",
    statement:"Find number of pairs (i < j) in arr[N] whose sum equals K.",
    sample:"[1, 5, 7, 1], K=6 -> 2",
    approach:"Use manual open-addressing hash map storing seen frequencies in O(n).",
    code:`#include <stdio.h>
#define HSIZE 4099
typedef struct { long long key; int val, used; } HNode;
int hfn(long long k) { long long h = k % HSIZE; return (int)(h < 0 ? h + HSIZE : h); }
void hadd(HNode t[], long long k) {
    int i = hfn(k);
    while (t[i].used && t[i].key != k) i = (i + 1) % HSIZE;
    if (!t[i].used) { t[i].used = 1; t[i].key = k; t[i].val = 0; }
    t[i].val++;
}
int hget(HNode t[], long long k) {
    int i = hfn(k);
    while (t[i].used) { if (t[i].key == k) return t[i].val; i = (i + 1) % HSIZE; }
    return 0;
}
int pairSumCount(int a[], int n, int K) {
    HNode t[HSIZE] = {0};
    int ans = 0;
    for (int i = 0; i < n; i++) {
        ans += hget(t, (long long)K - a[i]);
        hadd(t, a[i]);
    }
    return ans;
}` },
  { id:"B38", source:"Basic", num:38, day:2, category:"Arrays", title:"Ascending & Frequency >= 3 Check",
    statement:"Return 1 if array is non-decreasing and every element appears at least 3 times, else 0.",
    sample:"[1,1,1,3,3,3,3] -> 1 | [1,1,1,2,2] -> 0",
    approach:"Single pass tracking run length; check a[i] >= a[i-1] and run >= 3 on every transition and at end.",
    code:`#include <stdio.h>
int checkAscFreq3(int a[], int n) {
    if (n < 3) return 0;
    int run = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) return 0;
        if (a[i] == a[i - 1]) run++;
        else { if (run < 3) return 0; run = 1; }
    }
    return run >= 3 ? 1 : 0;
}` },
  { id:"B39", source:"Basic", num:39, day:2, category:"Arrays", title:"Max Pair Sum with Equal Digit Sum",
    statement:"Pick i != j with equal sum of digits and maximize nums[i] + nums[j].",
    sample:"[18,43,36,13,7] -> 54",
    approach:"Array best[82] initialized to -1 stores largest number seen per digit sum in O(n).",
    code:`#include <stdio.h>
int maxEqualDigitSum(int nums[], int n) {
    int best[82];
    for (int i = 0; i < 82; i++) best[i] = -1;
    int ans = -1;
    for (int i = 0; i < n; i++) {
        int x = nums[i], ds = 0;
        while (x > 0) { ds += x % 10; x /= 10; }
        if (best[ds] != -1 && best[ds] + nums[i] > ans) ans = best[ds] + nums[i];
        if (nums[i] > best[ds]) best[ds] = nums[i];
    }
    return ans;
}` },
  { id:"B41", source:"Basic", num:41, day:2, category:"Arrays", title:"Matrix Multiplication",
    statement:"Multiply two user-entered matrices after checking C1 == R2.",
    sample:"(R1 x C1) * (C1 x C2) -> (R1 x C2)",
    approach:"Triple nested loop i, j, k accumulating res[i][j] += A[i][k] * B[k][j].",
    code:`#include <stdio.h>
void matMul(int A[][50], int R1, int C1, int B[][50], int R2, int C2, int R[][50]) {
    if (C1 != R2) { printf("Incompatible\\n"); return; }
    for (int i = 0; i < R1; i++) {
        for (int j = 0; j < C2; j++) {
            R[i][j] = 0;
            for (int k = 0; k < C1; k++) R[i][j] += A[i][k] * B[k][j];
        }
    }
}` },
  { id:"B42", source:"Basic", num:42, day:2, category:"Arrays", title:"Median of Two Sorted Arrays (Size n)",
    statement:"Find median of merged array from two sorted arrays a[] and b[] of size n.",
    sample:"a=[1,12,15,26,38], b=[2,13,17,30,45] -> 16",
    approach:"Two-pointer merge counting up to n-th and (n+1)-th elements in O(n).",
    code:`#include <stdio.h>
double medianSameSize(int a[], int b[], int n) {
    int i = 0, j = 0, prev = 0, cur = 0;
    for (int cnt = 0; cnt <= n; cnt++) {
        prev = cur;
        if (i < n && (j >= n || a[i] <= b[j])) cur = a[i++];
        else cur = b[j++];
    }
    return (prev + cur) / 2.0;
}` },
  { id:"B43", source:"Basic", num:43, day:2, category:"Sorting", title:"Bubble Sort",
    statement:"Sort an array using Bubble Sort.", sample:"O(n^2) worst, O(n) best, Stable",
    approach:"Swap adjacent out-of-order pairs; break early if a full pass does 0 swaps.",
    code:`void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}` },
  { id:"B44", source:"Basic", num:44, day:2, category:"Sorting", title:"Insertion Sort",
    statement:"Sort an array using Insertion Sort.", sample:"O(n^2) worst, O(n) best, Stable",
    approach:"Pick key = a[i], shift elements > key right by 1, insert key.",
    code:`void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
}` },
  { id:"B45", source:"Basic", num:45, day:2, category:"Sorting", title:"Selection Sort",
    statement:"Sort an array using Selection Sort.", sample:"O(n^2) always, Unstable",
    approach:"Find minimum index in [i..n-1] and swap with a[i].",
    code:`void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;
        int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
    }
}` },
  { id:"B46", source:"Basic", num:46, day:2, category:"Sorting", title:"Bucket Sort",
    statement:"Sort an array using Bucket Sort.", sample:"O(n+k) avg, Stable",
    approach:"Distribute elements into B buckets (2D array + counts), insertion-sort each bucket, concatenate.",
    code:`void bucketSort(int a[], int n) {
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    int B = 10, buckets[10][100], cnt[10] = {0};
    for (int i = 0; i < n; i++) {
        int b = (int)((long long)a[i] * B / (mx + 1));
        buckets[b][cnt[b]++] = a[i];
    }
    int k = 0;
    for (int b = 0; b < B; b++) {
        for (int i = 1; i < cnt[b]; i++) {
            int key = buckets[b][i], j = i - 1;
            while (j >= 0 && buckets[b][j] > key) { buckets[b][j + 1] = buckets[b][j]; j--; }
            buckets[b][j + 1] = key;
        }
        for (int i = 0; i < cnt[b]; i++) a[k++] = buckets[b][i];
    }
}` },
  { id:"B47", source:"Basic", num:47, day:2, category:"Sorting", title:"Radix Sort",
    statement:"Sort an array using Radix Sort.", sample:"O(d*(n+10)), Stable",
    approach:"Apply stable Counting Sort on digit exp = 1, 10, 100... up to max element.",
    code:`void countDigit(int a[], int n, int exp) {
    int out[1000], cnt[10] = {0};
    for (int i = 0; i < n; i++) cnt[(a[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) cnt[i] += cnt[i - 1];
    for (int i = n - 1; i >= 0; i--) out[--cnt[(a[i] / exp) % 10]] = a[i];
    for (int i = 0; i < n; i++) a[i] = out[i];
}
void radixSort(int a[], int n) {
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    for (int exp = 1; mx / exp > 0; exp *= 10) countDigit(a, n, exp);
}` },
  { id:"B48", source:"Basic", num:48, day:2, category:"Sorting", title:"Counting Sort",
    statement:"Sort non-negative integers using Counting Sort.", sample:"O(n+k), Stable",
    approach:"Count frequencies in cnt[max+1], prefix sum cnt[], place backwards into out[] for stability.",
    code:`void countingSort(int a[], int n) {
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    int cnt[1001] = {0}, out[1000];
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    for (int i = 1; i <= mx; i++) cnt[i] += cnt[i - 1];
    for (int i = n - 1; i >= 0; i--) out[--cnt[a[i]]] = a[i];
    for (int i = 0; i < n; i++) a[i] = out[i];
}` },
  { id:"B49", source:"Basic", num:49, day:2, category:"Sorting", title:"Tree Sort",
    statement:"Sort an array using a Binary Search Tree.", sample:"O(n log n) avg",
    approach:"Insert each element into a static-pool BST, then run inorder traversal.",
    code:`typedef struct TNode { int v; struct TNode *l, *r; } TNode;
TNode tPool[1000]; int tPtr = 0;
TNode* insBST(TNode *r, int v) {
    if (!r) { TNode *n = &tPool[tPtr++]; n->v = v; n->l = n->r = 0; return n; }
    if (v < r->v) r->l = insBST(r->l, v); else r->r = insBST(r->r, v);
    return r;
}
void inorder(TNode *r, int a[], int *idx) {
    if (!r) return;
    inorder(r->l, a, idx);
    a[(*idx)++] = r->v;
    inorder(r->r, a, idx);
}` },
  { id:"B50", source:"Basic", num:50, day:2, category:"Sorting", title:"Shell Sort",
    statement:"Sort an array using Shell Sort.", sample:"O(n^1.3) avg, O(1) space",
    approach:"Gapped insertion sort with gap = n/2, gap /= 2 down to 1.",
    code:`void shellSort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) { a[j] = a[j - gap]; j -= gap; }
            a[j] = tmp;
        }
    }
}` },
  { id:"B51", source:"Basic", num:51, day:2, category:"Sorting", title:"Quick Sort",
    statement:"Sort an array using Quick Sort.", sample:"O(n log n) avg, In-place",
    approach:"Lomuto partition around pivot; recurse on left and right subarrays.",
    code:`int partition(int a[], int lo, int hi) {
    int piv = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= piv) { i++; int t = a[i]; a[i] = a[j]; a[j] = t; }
    }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    return i + 1;
}
void quickSort(int a[], int lo, int hi) {
    if (lo < hi) {
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }
}` },
  { id:"B52", source:"Basic", num:52, day:2, category:"Sorting", title:"Heap Sort",
    statement:"Sort an array using Heap Sort.", sample:"O(n log n) worst, O(1) space",
    approach:"Build max-heap bottom-up from n/2 - 1 down to 0, then extract max repeatedly.",
    code:`void heapify(int a[], int n, int i) {
    int mx = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[mx]) mx = l;
    if (r < n && a[r] > a[mx]) mx = r;
    if (mx != i) {
        int t = a[i]; a[i] = a[mx]; a[mx] = t;
        heapify(a, n, mx);
    }
}
void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;
        heapify(a, i, 0);
    }
}` },
  { id:"B53", source:"Basic", num:53, day:2, category:"Sorting", title:"Merge Sort",
    statement:"Sort an array using Merge Sort.", sample:"O(n log n) worst, Stable",
    approach:"Divide at mid, recursively sort halves, merge using temporary array.",
    code:`void merge(int a[], int l, int m, int r) {
    int tmp[1000], i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (i = 0; i < k; i++) a[l + i] = tmp[i];
}
void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}` },
  { id:"B54", source:"Basic", num:54, day:2, category:"Strings", title:"Palindrome String Check",
    statement:"Check whether a given string is a palindrome.",
    sample:"Input: madam -> Palindrome",
    approach:"Two pointers l=0, r=my_strlen(s)-1; compare s[l] == s[r].",
    code:`#include <stdio.h>
int isPal(const char *s) {
    int l = 0, r = 0;
    while (s[r]) r++;
    r--;
    while (l < r) { if (s[l++] != s[r--]) return 0; }
    return 1;
}` },
  { id:"B55", source:"Basic", num:55, day:2, category:"Strings", title:"Next Lexicographical String",
    statement:"Find the next lexicographically greater permutation of a string.",
    sample:"Input: abc -> acb",
    approach:"Find rightmost i with s[i] < s[i+1], swap with rightmost j > i having s[j] > s[i], reverse [i+1..n-1].",
    code:`int nextPerm(char s[]) {
    int n = 0; while (s[n]) n++;
    int i = n - 2;
    while (i >= 0 && s[i] >= s[i + 1]) i--;
    if (i < 0) return 0;
    int j = n - 1;
    while (s[j] <= s[i]) j--;
    char t = s[i]; s[i] = s[j]; s[j] = t;
    int l = i + 1, r = n - 1;
    while (l < r) { t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
    return 1;
}` },
  { id:"B56", source:"Basic", num:56, day:2, category:"Strings", title:"Number of Ways to Select 3 Buildings",
    statement:"Count subsequences of length 3 in a binary string with no two consecutive equal chars ('010' or '101').",
    sample:"Input: 001101 -> Output: 6",
    approach:"Precompute total 0s & 1s. At each index, add left1 * right1 (if '0') or left0 * right0 (if '1'). O(n).",
    code:`long long numberOfWays(const char *s) {
    long long tot0 = 0, tot1 = 0, l0 = 0, l1 = 0, ans = 0;
    for (int i = 0; s[i]; i++) if (s[i] == '0') tot0++; else tot1++;
    for (int i = 0; s[i]; i++) {
        if (s[i] == '0') { ans += l1 * (tot1 - l1); l0++; }
        else             { ans += l0 * (tot0 - l0); l1++; }
    }
    return ans;
}` },
  { id:"B57", source:"Basic", num:57, day:2, category:"Strings", title:"Recognize wcwR Pattern",
    statement:"Verify string matches wcwR where w contains only {'a','b'} and wR is reverse of w.",
    sample:"Input: abcba -> Valid",
    approach:"Length must be odd, middle char s[n/2] == 'c', and for i < n/2: s[i] == s[n-1-i] and s[i] in {'a','b'}.",
    code:`int isWCWR(const char *s) {
    int n = 0; while (s[n]) n++;
    if (n % 2 == 0 || s[n / 2] != 'c') return 0;
    for (int i = 0; i < n / 2; i++) {
        if (s[i] != 'a' && s[i] != 'b') return 0;
        if (s[i] != s[n - 1 - i]) return 0;
    }
    return 1;
}` },
  { id:"B58", source:"Basic", num:58, day:2, category:"Strings", title:"Group Anagrams",
    statement:"Group strings that are anagrams of each other.",
    sample:"[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
    approach:"Sort chars of a copy of each word manually, sort word indices by key using my_strcmp, group adjacent equal keys.",
    code:`#include <stdio.h>
int my_strcmp(const char *a, const char *b) {
    int i = 0; while (a[i] && a[i] == b[i]) i++;
    return (unsigned char)a[i] - (unsigned char)b[i];
}
void sortChars(char *s) {
    for (int i = 1; s[i]; i++) {
        char k = s[i]; int j = i - 1;
        while (j >= 0 && s[j] > k) { s[j + 1] = s[j]; j--; }
        s[j + 1] = k;
    }
}
void groupAnagrams(char strs[][32], int n) {
    char keys[100][32]; int idx[100];
    for (int i = 0; i < n; i++) {
        int j = 0; while ((keys[i][j] = strs[i][j]) != '\\0') j++;
        sortChars(keys[i]); idx[i] = i;
    }
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (my_strcmp(keys[idx[j]], keys[idx[j + 1]]) > 0) {
                int t = idx[j]; idx[j] = idx[j + 1]; idx[j + 1] = t;
            }
    for (int i = 0; i < n; i++) {
        if (i == 0 || my_strcmp(keys[idx[i]], keys[idx[i - 1]]) != 0) printf("\\nGroup: ");
        printf("%s ", strs[idx[i]]);
    }
}` },
  { id:"B59", source:"Basic", num:59, day:2, category:"Strings", title:"Valid Number Parser",
    statement:"Return true if string s is a valid integer/decimal/scientific number.",
    sample:"\"+3.14\", \"-90E3\" -> true | \"99e2.5\", \"--6\" -> false",
    approach:"Track flags seenDigit, seenDot, seenExp; enforce sign only at index 0 or right after e/E, and digits after e/E.",
    code:`int isValidNumber(const char *s) {
    int seenDigit = 0, seenDot = 0, seenExp = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') seenDigit = 1;
        else if (c == '+' || c == '-') {
            if (i > 0 && s[i - 1] != 'e' && s[i - 1] != 'E') return 0;
        } else if (c == '.') {
            if (seenDot || seenExp) return 0;
            seenDot = 1;
        } else if (c == 'e' || c == 'E') {
            if (seenExp || !seenDigit) return 0;
            seenExp = 1; seenDigit = 0;
        } else return 0;
    }
    return seenDigit;
}` },
  { id:"B60", source:"Basic", num:60, day:2, category:"Strings", title:"Decode Run-Length Pattern",
    statement:"Expand pattern like 2a3bc4dE5F2G7H where missing count defaults to 1.",
    sample:"Input: 2a3bc -> aabbbc",
    approach:"Read multi-digit count manually, default to 1 if 0, print char `count` times.",
    code:`#include <stdio.h>
void decodeRLE(const char *s) {
    int i = 0;
    while (s[i]) {
        int cnt = 0;
        while (s[i] >= '0' && s[i] <= '9') { cnt = cnt * 10 + (s[i] - '0'); i++; }
        if (cnt == 0) cnt = 1;
        if (s[i]) {
            for (int k = 0; k < cnt; k++) putchar(s[i]);
            i++;
        }
    }
    putchar('\\n');
}` },
  { id:"B61", source:"Basic", num:61, day:2, category:"Strings", title:"Reverse Alphabets Keeping Special Chars",
    statement:"Reverse only alphabetic characters in a string while keeping special characters at original positions.",
    sample:"Input: Ab,c,de!$ -> ed,c,bA!$",
    approach:"Two pointers l, r: skip non-alpha chars manually, swap when both are letters.",
    code:`int my_isalpha(char c) { return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'); }
void reverseAlphaOnly(char *s) {
    int l = 0, r = 0;
    while (s[r]) r++;
    r--;
    while (l < r) {
        if (!my_isalpha(s[l])) l++;
        else if (!my_isalpha(s[r])) r--;
        else { char t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
    }
}` }
];
