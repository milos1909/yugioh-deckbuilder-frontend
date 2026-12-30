<script lang="ts" setup>
import { errorMessage as getErrorMessage } from '@/helpers/error';
import { UserService } from '@/services/user.service';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const year = new Date().getFullYear()

const router = useRouter()
const payload = ref({
    username: '',
    email: '',
    password: '',
    repeat: ''
})

const errorMessage = ref('')
const submitting = ref(false)

async function signUp() {
    if (submitting.value) return
    errorMessage.value = ''

    if(payload.value.username == '' || payload.value.email == '') {
        errorMessage.value = 'Username and email are required.'
        return
    }

    if(payload.value.password == '' || payload.value.repeat == '') {
        errorMessage.value = 'Password and repeated password are required.'
        return
    }

    if(payload.value.repeat !== payload.value.password) {
        errorMessage.value = 'Passwords do not match.'
        return
    }

    submitting.value = true
    try {
        const { username, email, password } = payload.value
        const { data } = await UserService.register({ username, email, password })
        if (data.emailVerificationRequired) {
            sessionStorage.setItem('verify_email', email)
            await router.replace('/verify')
        } else {
            await router.replace('/login?registered=1')
        }
    } catch (e) {
        errorMessage.value = getErrorMessage(e, 'Account could not be created.')
    } finally {
        submitting.value = false
    }
}
</script>

<template>
    <form class="form-signin m-auto" @submit.prevent="signUp">
        <img class="mb-4" src="/puzzle.jpg" alt="" width="42" height="42" />
        <h1 class="h3 mb-3 fw-normal">Please sign up</h1>
        <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
            {{ errorMessage }}
        </div>
        <div class="form-floating mb-2">
            <input type="text" autocomplete="username" class="form-control" id="username" placeholder="Username" v-model.trim="payload.username" />
            <label for="username">Username</label>
        </div>
        <div class="form-floating mb-2">
            <input type="email" class="form-control" id="email" placeholder="Email" v-model.trim="payload.email" />
            <label for="email">Email</label>
        </div>
        <div class="form-floating mb-2">
            <input type="password" autocomplete="new-password" class="form-control" id="password" placeholder="Password" v-model="payload.password" />
            <label for="password">Password</label>
        </div>
        <div class="form-floating mb-2">
            <input type="password" autocomplete="new-password" class="form-control" id="repeat-password" placeholder="Password" v-model="payload.repeat" />
            <label for="repeat-password">Repeat Password</label>
        </div>
        <button class="btn btn-primary w-100 my-2" type="submit" :disabled="submitting">
            <i class="fa-solid fa-arrow-right-to-bracket"></i> 
            Create account
        </button>
        <div>
            Already have an account? <RouterLink to="/login">Log in</RouterLink>
        </div>
    </form>
</template>
