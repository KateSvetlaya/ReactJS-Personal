
import { getCurrentUser } from "../../api/Authorize"
import { useQuery } from "@tanstack/react-query";
import { queryClient } from  "../../api/queryClient";
import { AuthForm } from "../AuthForm";
import { NoteForm } from "../NoteForm";
import { NotesListView } from "../NotesListView";
import { LogoutButton } from "../LogoutButton";
import { Layout } from "../Layout";
import { useEffect } from "react";
import { NoteView } from "../NoteView";
export const Account = () => {
    const userApi = useQuery({
        queryFn: getCurrentUser,
        queryKey: ['users', 'me'],
        retry: 0
    }, 
    queryClient
);
    useEffect (() => {
        console.log(userApi)
    }, [userApi]);

    switch(userApi.status){
        case "error":
            return <AuthForm />;
            case "success" :
                return (
                    <>
                    <div style={{
                        // display: 'flex',
                        // flexDirection: 'column',
                        // gap: '20px',
                        // padding: '20px',
                        // height: '100vh',
                        // boxSizing: 'border-box'
                        }}
                        >
                    <Layout>
                        {/* <NoteView></NoteView> */}
                        <NoteForm></NoteForm>
                        <NotesListView></NotesListView>
                        <LogoutButton></LogoutButton>
                    </Layout>
                    </div>
                    </>
        );
        case "pending":
            return <div>Идет загрузка...</div>
    } 
};