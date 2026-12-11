class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int n = s.size();
        int m = t.size();

        if (n > m)
            return false;

        vector<int> pref(n + 1), suff(n + 1);

        pref[0] = -1;
        int j = 0;
        for (int i = 0; i < n; i++) {

            while (j < m && t[j] != s[i])
                j++;

            if (j == m)
                pref[i + 1] = m;
            else
                pref[i + 1] = j++;
        }

        suff[n] = m;
        j = m - 1;

        for (int i = n - 1; i >= 0; i--) {
            while (j >= 0 && t[j] != s[i])
                j--;

            if (j < 0)
                suff[i] = -1;
            else
                suff[i] = j--;
        }

        if (pref[n] != m)
            return true;

        for (int i = 0; i < n; i++) {
            if (pref[i] < suff[i + 1] - 1)
                return true;
        }
        return false;
    }
};