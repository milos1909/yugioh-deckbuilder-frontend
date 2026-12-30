<script lang="ts" setup>
import { useAuth } from '@/hooks/auth.hook';
import { errorMessage as getErrorMessage } from '@/helpers/error';
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()

const payload = ref({
    username: '',
    password: ''
})

const { login } = useAuth()

const errorMessage = ref('')
const submitting = ref(false)

async function submitLogin() {
    if (submitting.value) return
    errorMessage.value = ''

    if (!payload.value.username || !payload.value.password) {
        errorMessage.value = 'Username and password are required.'
        return
    }

    submitting.value = true
    try {
        await login(payload.value)
    } catch (e) {
        errorMessage.value = getErrorMessage(e, 'Login failed. Please check your username and password.')
    } finally {
        submitting.value = false
    }
}
</script>

<template>
    <form class="form-signin m-auto" @submit.prevent="submitLogin">
        <img class="mb-4" src="/puzzle.jpg" alt="" width="42" height="42" />
        <h1 class="h3 mb-3 fw-normal">Please log in</h1>
        <div v-if="route.query.registered && !errorMessage" class="alert alert-success py-2">
            Account created. You can now log in.
        </div>
        <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
            {{ errorMessage }}
        </div>
        <div class="form-floating mb-2">
            <input type="text" autocomplete="username" class="form-control" id="username" placeholder="Username" v-model.trim="payload.username" />
            <label for="username">Username</label>
        </div>
        <div class="form-floating mb-2">
            <input type="password" autocomplete="current-password" class="form-control" id="password" placeholder="Password" v-model="payload.password" />
            <label for="password">Password</label>
        </div>
        <button class="btn btn-primary w-100 my-2" type="submit" :disabled="submitting">
            <i class="fa-solid fa-arrow-right-to-bracket"></i> 
            Log in
        </button>
        <div>
            Don't have an account? <RouterLink to="/signup">Sign up</RouterLink>
        </div>
    </form>
</template>
