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

pair<vector<string>, int> dijkstraMulti(string start, string end, string criteria)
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
        pair<int, string> top = pq.top();
int currentDist = top.first;
string currentCity = top.second;
        pq.pop();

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
                pq.push(make_pair(dist[neighbor.dest], neighbor.dest));
            }
        }
    }

    vector<string> path;

    if (dist[end] == INT_MAX)
        return {path, -1};

    string temp = end;

    while (temp != start)
    {
        path.push_back(temp);
        temp = parent[temp];
    }

    path.push_back(start);
    reverse(path.begin(), path.end());

    return {path, dist[end]};
}
vector<string> bfs(string start, string end)
{
    queue<vector<string>> q;
    unordered_map<string, bool> visited;

    q.push({start});
    visited[start] = true;

    while (!q.empty())
    {
        vector<string> path = q.front();
        q.pop();

        string last = path.back();

        if (last == end)
            return path;

        for (auto neighbor : graph[last])
        {
            if (!visited[neighbor.dest])
            {
                visited[neighbor.dest] = true;

                vector<string> newPath = path;
                newPath.push_back(neighbor.dest);

                q.push(newPath);
            }
        }
    }

    return {};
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
    pair<vector<string>, int> result = dijkstraMulti(src, dest, type);

vector<string> dijkstraPath = result.first;
int dijkstraCost = result.second;
// DIJKSTRA OUTPUT
cout << "DIJKSTRA\n";
cout << "Route: ";
for (auto city : dijkstraPath)
    cout << city << " ";
cout << "\nValue: " << dijkstraCost << "\n\n";

// ASTAR (TEMP SAME AS DIJKSTRA)
cout << "ASTAR\n";
cout << "Route: ";
for (auto city : dijkstraPath)
    cout << city << " ";
cout << "\nValue: " << dijkstraCost << "\n\n";

// BFS
auto bfsPath = bfs(src, dest);

cout << "BFS\n";
cout << "Route: ";
for (auto city : bfsPath)
    cout << city << " ";
cout << "\nStops: " << bfsPath.size() - 1 << "\n";

    return 0;
}