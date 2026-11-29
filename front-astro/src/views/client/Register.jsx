import { translate } from "../../lib/i18n"
import AuthForm from "../../components/AuthForm"
import { navigate } from "../../lib/navigate"

export default function Register() {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <AuthForm
          mode="register"
          onSuccess={() => navigate("/")}
        />

        <div className="auth-switch">
          <span>{translate("¿Ya tienes cuenta?")}</span>

          <button
            className="ghost"
            onClick={() => navigate("/login")}
          >
            {translate("Iniciar sesión")}
          </button>
        </div>
      </div>
    </div>
  )
}