import LanguageSelector from "./LanguageSelector"
import { translate } from "../lib/i18n"
import { useState } from "react"
import { mutateGraphQL } from "../lib/apollo"
import { M_LOGIN, M_REGISTRAR_USUARIO } from "../lib/queries"
import { useAuthStore } from "../store/authStore"
import { Input } from "@/components/motion/input"
import { Eye, EyeOff } from "lucide-react"

export default function AuthForm({ mode = "login", onSuccess }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [nombre, setNombre] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const loginStore = useAuthStore((state) => state.login)
    const isRegister = mode === "register"

    const submit = async (event) => {
        event.preventDefault()
        setError("")

        if (isRegister && password !== confirmPassword) {
            setError(translate("Las contraseñas no coinciden"))
            return
        }

        setLoading(true)

        try {
            let response

            if (isRegister) {
                const result = await mutateGraphQL(M_REGISTRAR_USUARIO, {
                    datos: {
                        nombre,
                        email,
                        password
                    }
                })

                response = result.registrarUsuario
            } else {
                const result = await mutateGraphQL(M_LOGIN, {
                    email,
                    password
                })

                response = result.login
            }

            if (!response.ok) {
                throw new Error(response.mensaje)
            }

            loginStore(response.usuario, response.token)

            if (onSuccess) {
                onSuccess(response.usuario)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form className="auth-form" onSubmit={submit}>
            <div className="auth-heading">
            <LanguageSelector />
            <h1>{isRegister ? translate("Crear cuenta") : translate("Iniciar sesión")}</h1>
            <p>
                {isRegister
                ? translate("Crea tu cuenta y comienza tu próxima aventura.")
                : translate("Continúa tu aventura en Quest Merchant.")}
            </p>
            </div>

            {isRegister && (
            <Input
                label={translate("Nombre")}
                required
                value={nombre}
                onChange={setNombre}
                placeholder={translate("Tu nombre")}
            />
            )}

            <Input
                label={translate("Correo")}
                required
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="aventurero@correo.com"
            />

            <Input
                label={translate("Contraseña")}
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                autoComplete={
                    isRegister ? "new-password" : "current-password"
                }
                rightIcon={
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword
                            ? translate("Ocultar contraseña")
                            : translate("Mostrar contraseña")
                        }
                        aria-pressed={showPassword}
                        title={
                            showPassword
                            ? translate("Ocultar contraseña")
                            : translate("Mostrar contraseña")
                        }
                    >
                        {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                }
            />

            
            {isRegister && (
                <Input
                    label={translate("Confirmar contraseña")}
                    required
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    rightIcon={
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                        aria-label={
                        showConfirmPassword
                            ? translate("Ocultar contraseña")
                            : translate("Mostrar contraseña")
                        }           
                        aria-pressed={showConfirmPassword}
                    >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                    </button>
                    }
                    error={
                    confirmPassword && password !== confirmPassword
                        ? translate("Las contraseñas no coinciden")
                        : false
                    }
                    success={
                        Boolean(confirmPassword) &&
                        password === confirmPassword
                    }
                />
            )}

            {error && <div className="inline-error">{translate(error)}</div>}

            <button className="auth-submit" disabled={loading}>
            {loading
                ? translate("Procesando...")
                : isRegister
                ? translate("Crear cuenta")
                : translate("Iniciar sesión")}
            </button>
        </form>
    )
}