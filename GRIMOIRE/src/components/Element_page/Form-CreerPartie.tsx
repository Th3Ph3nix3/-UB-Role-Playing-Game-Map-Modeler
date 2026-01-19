
import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";

import { useUser } from "@components/context/UserInfoContext";
import { useGame } from "@components/context/GameInfoContext";

const formSchema = z.object({
    GameName: z
        .string()
        .min(1, "Veuillez rentrer un nom de partie valide"),
    password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
})

type FormData = z.infer<typeof formSchema>;

const FormCreerPartie = function () {

    const { user } = useUser();
    const { setGame } = useGame();

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    // Fonction utilitaire pour formater la date et l'heure
    const getNowDateTime = () => {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const hours = String(d.getHours()).padStart(2, "0");
        const minutes = String(d.getMinutes()).padStart(2, "0");
        const seconds = String(d.getSeconds()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    // Utilisation de useEffect pour envoyer la requête après la soumission
    useEffect(() => {
        if (!submittedData || !user?.id_user) return;

        const createGame = async () => {
            try {
                // 1) Création de la partie
                const resGame = await fetch("http://localhost/api/games", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        id_mj: user.id_user,
                        game_name: submittedData.GameName,
                        password: submittedData.password,
                        log: "cacoucacou",
                    }),
                });

                if (!resGame.ok) {
                    throw new Error(`Erreur HTTP games: ${resGame.status}`);
                }

                const dataGame = await resGame.json();
                // Selon ton API, dataGame.data contient l’élément créé
                const newGame = dataGame.data;
                const idGame = newGame?.id_game;

                if (!idGame) {
                    throw new Error("Impossible de récupérer l'id de la partie créée");
                }

                // 2) Ajout du MJ dans Player_Lists (il participe aussi)
                const now = getNowDateTime();

                const resPlayerList = await fetch(
                    "http://localhost/api/player_lists",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            id_game: idGame,
                            id_player: user.id_user,
                            last_connection: now,
                        }),
                    }
                );

                if (!resPlayerList.ok) {
                    throw new Error(
                        `Erreur HTTP player_lists: ${resPlayerList.status}`
                    );
                }

                const dataPlayerList = await resPlayerList.json();
                console.log("Player_Lists insert:", dataPlayerList);

                // Tout s'est bien passé
                setSubmittedData(null);
                setError(null);
                navigate("/Maps");

                setGame({
                    id_game: idGame,
                    password: newGame.password,
                    game_name : newGame.game_name,
                });
            } catch (e: any) {
                console.error("Erreur:", e);
                setError(e.message ?? "Erreur lors de la création de la partie");
            }
        };

        createGame();
    }, [submittedData, user?.id_user, navigate]);

    return <>
        <div className="BodyCreerPartie">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="InputGameName">
                    <TextField
                        label="Nom de la partie"
                        Labelregister="GameName"
                        placeholder="Rentrez le nom de votre partie"
                        required
                        register={register}
                        erreur={{ message: errors.GameName?.message, visible: !!errors.GameName }}
                    />
                </div>

                <PasswordInput
                    label="Mot de passe de la partie"
                    Labelregister="password"
                    placeholder="Rentrez le mot de passe pour votre partie"
                    required
                    register={register}
                    erreur={{ message: errors.password?.message, visible: !!errors.password }}
                />

                <button className="Validation" type="submit">Creer la partie</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </div>
    </>
}

export default FormCreerPartie;