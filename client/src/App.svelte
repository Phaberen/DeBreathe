<script>
    import { onMount } from "svelte";
    import { Router, Route, Link } from "svelte-routing";
    import toastr from "toastr";
    import Login from "./pages/Login/Login.svelte";
    import { user } from "./stores/userStore.js";
    import { fetchGet, fetchPost } from "./util/fetch.js";

    const url = "";

    onMount(async () => {
        const result = await fetchGet("/api/me");
        if (result.data) {
            user.set(result.data);
        }
    });

    async function logout() {
        await fetchPost("/api/logout");
        user.set(null);
        toastr.info("Logged out");
    }
</script>

<Router {url}>

    <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        {#if $user}
            <button onclick={logout}>Log out</button>
        {/if}
    </nav>

    <div>
        <Route path="/">
            <h1>DeBreathe</h1>
        </Route>
        <Route path="/dashboard">
            {#if $user}
                <h1>Dashboard</h1>
                <p>Logged in as {$user.email}</p>
            {:else}
                <Login />
            {/if}
        </Route>
    </div>

</Router>
