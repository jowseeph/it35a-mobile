import { IonButton, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonButtons, useIonRouter, IonIcon } from "@ionic/react";
import { logoGoogle } from "ionicons/icons";
import { supabase } from "./lib/supabaseClient";

const Login: React.FC = () => {
 const navigation = useIonRouter();

      const doLogin = () => {
    navigation.push('/app', 'forward', 'replace')
 }
    //Google Sign in
    const signInWithGoogle = async () => {

        await supabase.auth.signInWithOAuth({
            provider:'google',
            options: {
                redirectTo:'${window.location.origin}/app'
            }

        });

    };
   return(
    <IonPage>
        <IonHeader>
            <IonToolbar>
                <IonTitle>Login </IonTitle>
            </IonToolbar>
        </IonHeader>
        <IonContent fullscreen >
            <IonButton onClick={signInWithGoogle} expand="full" fill="outline" shape="round">
                <IonIcon icon={logoGoogle} />
                continue via Google
            </IonButton>
            <IonButton expand= "full" onClick={() => doLogin ()}>
                Login
            </IonButton>

        </IonContent>
    </IonPage>

   );

}   

export default Login;