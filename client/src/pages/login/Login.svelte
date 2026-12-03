<script>
    import toastr from "toastr";
    import { fetchPost } from "../../util/fetch.js";
    import { user } from "../../stores/userStore.js";

    let email = $state("");
    let password = $state("");

    async function login() {
        const result = await fetchPost("/api/login", { email, password });
        if (result.errorMessage) {
            toastr.error(result.errorMessage);
            return;
        }
        user.set(result.data);
        toastr.success("Logged in");
    }

    async function signup() {
        const result = await fetchPost("/api/register", { email, password });
        if (result.errorMessage) {
            toastr.error(result.errorMessage);
            return;
        }
        toastr.success("Account created, you can log in now");
    }
</script>

<h1>Log in</h1>

<input type="email" bind:value={email} placeholder="Email">
<input type="password" bind:value={password} placeholder="Password">
<button onclick={login}>Log in</button>
<button onclick={signup}>Sign up</button>