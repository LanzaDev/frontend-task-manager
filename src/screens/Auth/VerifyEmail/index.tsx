import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { User, Lock, Eye, EyeOff, Mail } from "lucide-react";
import { useAlertWarning } from "@/hooks/useWarning";
import { useAlertSuccess } from "@/hooks/useSuccess";
import { createUserSchema } from "@/schemas/auth/create";
import { register } from "@/services/auth/register";
import Swal from "sweetalert2";
import { verifyEmail } from "@/services/auth/verify-email";

export default function VerifyEmail() {
const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { alertWarningTerms } = useAlertWarning();
  const { alertSuccessEmailVerified } = useAlertSuccess();

  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [errors, setErrors] = useState<{ code?: string }>({});
  const [loading, setLoading] = useState(false);

  // Quando a página carrega, extrai o token e o code da URL (se existirem)
  useEffect(() => {
    const tokenParam = searchParams.get("token");
    const codeParam = searchParams.get("code");

    if (tokenParam) setToken(tokenParam);
    if (codeParam) setCode(codeParam);

    // Caso o token já exista na URL, tenta verificar automaticamente
    if (tokenParam || codeParam) {
      handleVerify({ token: tokenParam ?? undefined, code: codeParam ?? undefined });
    }
  }, [searchParams]);

  async function handleVerify(data?: { token?: string; code?: string }) {
    const payload = data ?? { token, code };

    if (!payload.token && !payload.code) {
      setErrors({ code: "Insira o código ou acesse o link do e-mail." });
      return;
    }

    setLoading(true);
    setErrors({});
    try {
      const res = await verifyEmail(payload);
      
      if (!res || !res.message) {
        throw new Error("Resposta inesperada do servidor");
      }

      console.log(res.message);
      alertSuccessEmailVerified();
    } catch (err: any) {
      const msg = err.response?.data?.message ?? "Falha na verificação. Código ou token inválido.";
      console.log(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await handleVerify();
  }

  return (
    <div className="flex h-dvh">
      {/* Coluna principal */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-100">
        <Card className="w-full max-w-sm border-none shadow-none bg-gray-100">
          <CardHeader className="flex flex-col items-center">
            <img
              className="max-w-2xs"
              src="/OrganizationTechLogo.png"
              alt="OrganizationTech Logo"
            />
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-3">
              {/* Campo do código */}
              <div className="relative flex flex-col">
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-gray-500">
                    <User size={18} />
                  </span>
                  <Input
                    type="text"
                    placeholder="Digite o código recebido no e-mail"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className={`pl-10 h-12 text-base ${
                      errors.code ? "border-red-500 focus:ring-red-500" : ""
                    }`}
                  />
                </div>
                {errors.code && (
                  <span className="text-red-500 text-sm mt-1">{errors.code}</span>
                )}
              </div>

              {/* Botão principal */}
              <Button
                type="submit"
                className="w-full h-12 text-lg bg-teal-500 hover:bg-teal-600 text-white transition-colors"
                disabled={loading}
              >
                {loading ? "Verificando..." : "Verificar código"}
              </Button>

              {/* Link de reenvio */}
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => navigate("/resend-email")}
                  className="text-sm text-teal-500 hover:text-teal-700 font-medium cursor-pointer underline transition-colors"
                >
                  Não recebeu o e-mail? Reenviar
                </button>
              </div>
            </CardContent>
          </form>
        </Card>
      </div>

      {/* Coluna Azul */}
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
