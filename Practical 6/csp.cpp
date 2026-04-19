#include <bits/stdc++.h>
#include <vector>
#include <unordered_map>
#include <unordered_set>
using namespace std;

struct Variable {
    string name;
    unordered_set<int> domain;
};

struct Constraint {
    vector<string> variables;
    bool (*check)(const unordered_map<string, int>&);
};

class CSP {
private:
    vector<Variable> variables;
    vector<Constraint> constraints;
    unordered_map<string, int> assignment;

public:
    void addVariable(const string& name, const unordered_set<int>& domain) {
        variables.push_back({name, domain});
    }

    void addConstraint(const vector<string>& vars, bool (*checkFunc)(const unordered_map<string, int>&)) {
        constraints.push_back({vars, checkFunc});
    }

    bool isConsistent(const string& var, int value) {
        assignment[var] = value;
        for (const auto& constraint : constraints) {
            bool hasVar = find(constraint.variables.begin(), constraint.variables.end(), var) != constraint.variables.end();
            if (hasVar && !constraint.check(assignment)) {
                assignment.erase(var);
                return false;
            }
        }
        assignment.erase(var);
        return true;
    }

    bool backtrack() {
        if (assignment.size() == variables.size()) {
            return true;
        }

        for (auto& var : variables) {
            if (assignment.find(var.name) == assignment.end()) {
                for (int value : var.domain) {
                    if (isConsistent(var.name, value)) {
                        assignment[var.name] = value;
                        if (backtrack()) {
                            return true;
                        }
                        assignment.erase(var.name);
                    }
                }
                return false;
            }
        }
        return false;
    }

    void printSolution() {
        cout << "Solution:\n";
        for (const auto& [var, value] : assignment) {
            cout << var << " = " << value << "\n";
        } 
    }
};

int main() {
    CSP csp;
    csp.addVariable("X", {1, 2, 3});
    csp.addVariable("Y", {1, 2, 3});

    csp.addConstraint({"X", "Y"}, [](const unordered_map<string, int>& a) {
        return a.at("X") != a.at("Y");
    });

    if (csp.backtrack()) {
        csp.printSolution();
    } else {
        cout << "No solution found\n";
    }

    return 0;
}