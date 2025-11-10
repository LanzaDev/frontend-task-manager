import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { KeyRound } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { verifyResetPassword } from "@/services/auth/password-reset-verify";

export default function VerifyCode() {
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState<{ code?: string }>({});
  const navigate = useNavigate();
  const location = useLocation();

  // Extrai token e code da URL
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");
  const codeFromUrl = searchParams.get("code");

  // Se vier por link, valida automaticamente
  useEffect(() => {
    const autoVerify = async () => {
      if (token || codeFromUrl) {
        try {
          await verifyResetPassword({ token, code: codeFromUrl });

          // salva no localStorage para etapa 2
          if (token) localStorage.setItem("resetToken", token);
          if (codeFromUrl) localStorage.setItem("resetCode", codeFromUrl);

          Swal.fire({
            icon: "success",
            title: "Código validado!",
            text: "Agora você pode redefinir sua senha.",
            showConfirmButton: false,
            timer: 2000,
          }).then(() => navigate("/step2"));
        } catch {
          Swal.fire({
            icon: "error",
            title: "Link ou código inválido!",
            confirmButtonColor: "#14B8A6",
          });
        }
      }
    };

    autoVerify();
  }, [token, codeFromUrl, navigate]);

  // Caso o usuário insira manualmente o código
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!code.trim()) {
      setErrors({ code: "Campo obrigatório" });
      return;
    }

    try {
      await verifyResetPassword({ code });

      // salva no localStorage para etapa 2
      localStorage.setItem("resetCode", code);

      Swal.fire({
        icon: "success",
        title: "Código validado!",
        text: "Agora você pode redefinir sua senha.",
        showConfirmButton: false,
        timer: 2000,
      }).then(() => navigate("/step2"));
    } catch {
      Swal.fire({
        icon: "error",
        title: "Código inválido!",
        confirmButtonColor: "#14B8A6",
      });
    }
  };

  return (
    <div className="flex h-screen">
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100">
        <Card className="w-full max-w-sm border-none shadow-none bg-gray-100">
          <CardHeader className="flex flex-col items-center">
            <img src="/OrganizationTechLogo.png" alt="OrganizationTech Logo" />
            <h2 className="mt-4 text-lg text-center font-semibold">
              Digite o código recebido no seu e-mail
            </h2>
          </CardHeader>

          {!token && !codeFromUrl && (
            <form onSubmit={handleVerify}>
              <CardContent className="space-y-3">
                <div className="relative flex flex-col">
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-gray-500">
                      <KeyRound size={18} />
                    </span>
                    <Input
                      type="text"
                      placeholder="Insira o código"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className={`pl-10 h-12 text-base ${
                        errors.code ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                  <span
                    className={`text-red-500 text-sm mt-1 transition-all duration-300 ease-in-out transform ${
                      errors.code
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-2"
                    }`}
                  >
                    {errors.code || "Campo oculto"}
                  </span>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-lg bg-teal-500 hover:bg-teal-600 text-white"
                >
                  Verificar
                </Button>
              </CardContent>
            </form>
          )}
        </Card>
      </div>

      <div
        className="w-full bg-gradient-to-b hidden md:block"
        style={{
          background:
            "linear-gradient(to bottom, rgba(18,48,115,0.772), #2563eb)",
        }}
      />
    </div>
  );
}
