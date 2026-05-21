export interface SignUpRequest {
    username: string,
    email: string,
    photo: string|null|File,
    password: string,
    password_confirmation: string //para que Laravel lo reciba bien debe tener este nombre y no passwordConfirm
    acceptedPrivacy: boolean,
}
