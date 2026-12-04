export async function getTasks() 
{
    let response = await fetch
    (
        "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );
    if (!response.ok)
       {
        throw new Error("Failed to load tasks");
    }
    let data = await response.json();
    return data;
}
