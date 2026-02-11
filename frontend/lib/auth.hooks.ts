import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getSession, login, logout, register } from "./auth.api";
import { useRouter } from "next/navigation";

export const useAuth = () => {
  return useQuery({
    queryKey: ["auth", "session"],
    queryFn: async () => {
      try {
        const session = await getSession();
        console.log("Auth session:", session);
        return session;
      } catch (error) {
        console.log("Auth session error:", error);
        throw error;
      }
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      console.log("Login successful:", data);
      // Invalidate auth queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      // Direct redirect to dashboard
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Login failed:", error);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      console.log("Registration successful:", data);
      // Invalidate auth queries
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      // Direct redirect to dashboard
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Registration failed:", error);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      router.push("/login");
    },
    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });
};