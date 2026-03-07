#include <iostream>
#include <unordered_map>
#include <vector>
#include <queue>
#include <climits>
#include <fstream>
#include <algorithm>

using namespace std;

struct Flight
{
    string dest;
    int distance;
    int cost;
    int time;
};

unordered_map<string, vector<Flight>> graph;

void loadFromFile(string filename)
{
    ifstream file(filename);

    string src, dest;
    int dist, cost, time;

    while (file >> src >> dest >> dist >> cost >> time)
    {
        graph[src].push_back({dest, dist, cost, time});
        graph[dest].push_back({src, dist, cost, time});
    }
}

void dijkstraMulti(string start, string end, string criteria)
{
    unordered_map<string, int> dist;
    unordered_map<string, string> parent;

    for (auto city : graph)
        dist[city.first] = INT_MAX;

    priority_queue<
        pair<int, string>,
        vector<pair<int, string>>,
        greater<pair<int, string>>>
        pq;

    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty())
    {
        auto top = pq.top();
        pq.pop();

        int currentDist = top.first;
        string currentCity = top.second;

        for (auto neighbor : graph[currentCity])
        {
            int weight;

            if (criteria == "distance")
                weight = neighbor.distance;
            else if (criteria == "cost")
                weight = neighbor.cost;
            else
                weight = neighbor.time;

            if (dist[neighbor.dest] > currentDist + weight)
            {
                dist[neighbor.dest] = currentDist + weight;
                parent[neighbor.dest] = currentCity;

                pq.push({dist[neighbor.dest], neighbor.dest});
            }
        }
    }

    if (dist[end] == INT_MAX)
    {
        cout << "No route found";
        return;
    }

    cout << "Optimal " << criteria << " = " << dist[end] << endl;

    vector<string> path;
    string temp = end;

    while (temp != start)
    {
        path.push_back(temp);
        temp = parent[temp];
    }

    path.push_back(start);
    reverse(path.begin(), path.end());

    cout << "Route: ";
    for (auto city : path)
        cout << city << " ";
}

int main(int argc, char *argv[])
{
    if (argc < 4)
    {
        cout << "Invalid arguments";
        return 0;
    }

    string src = argv[1];
    string dest = argv[2];
    string type = argv[3];

    loadFromFile("../routes.txt");

    dijkstraMulti(src, dest, type);

    return 0;
}