#include <iostream>
#include <vector>
using namespace std;

class WaitForGraph {
    int n;
    vector<vector<int>> allocation;
    vector<vector<int>> request;
    vector<vector<int>> wfg;

public:
    WaitForGraph(int p, int r) {
        n = p;
        allocation.resize(r, vector<int>(p, 0));
        request.resize(p, vector<int>(r, 0));
        wfg.resize(p);
    }

    void input(int p, int r) {
        cout << "\nEnter Allocation matrix (Resource -> Process):\n";
        for (int i = 0; i < r; i++)
            for (int j = 0; j < p; j++)
                cin >> allocation[i][j];

        cout << "\nEnter Request matrix (Process -> Resource):\n";
        for (int i = 0; i < p; i++)
            for (int j = 0; j < r; j++)
                cin >> request[i][j];
    }

    void convertToWFG(int p, int r) {
        for (int i = 0; i < p; i++) {
            for (int j = 0; j < r; j++) {
                if (request[i][j] == 1) {
                    for (int k = 0; k < p; k++) {
                        if (allocation[j][k] == 1) {
                            wfg[i].push_back(k);
                        }
                    }
                }
            }
        }
    }

    void displayWFG() {
        cout << "\nWait-For Graph:\n";
        for (int i = 0; i < n; i++) {
            cout << "P" << i << " -> ";
            for (int j : wfg[i])
                cout << "P" << j << " ";
            cout << endl;
        }
    }

    bool detectCycleUtil(int v, vector<bool>& visited, vector<bool>& recStack) {
        visited[v] = true;
        recStack[v] = true;

        for (int neighbor : wfg[v]) {
            if (!visited[neighbor] && detectCycleUtil(neighbor, visited, recStack))
                return true;
            else if (recStack[neighbor])
                return true;
        }

        recStack[v] = false;
        return false;
    }

    bool detectDeadlock() {
        vector<bool> visited(n, false);
        vector<bool> recStack(n, false);

        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                if (detectCycleUtil(i, visited, recStack))
                    return true;
            }
        }
        return false;
    }
};

int main() {
    int p, r;

    cout << "Enter number of processes: ";
    cin >> p;

    cout << "Enter number of resources: ";
    cin >> r;

    WaitForGraph wfg(p, r);

    wfg.input(p, r);
    wfg.convertToWFG(p, r);

    wfg.displayWFG();

    if (wfg.detectDeadlock())
        cout << "\nDeadlock detected (Cycle present).\n";
    else
        cout << "\nNo deadlock (No cycle).\n";

    return 0;
}