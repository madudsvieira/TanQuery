import { QueryClient, QueryClientProvider as TanstackProvider } from "@tanstack/react-query";

const QueryClient = new QueryClient();

export default function QueryClientProvider({children}){
    return(
        <TanstackProvider client={QueryClient}>
            {children}
        </TanstackProvider>
    )
}