import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";

import { z } from "zod";

import { useUser } from "@components/context/UserInfoContext";
import { useGame } from "@components/context/GameInfoContext";

const formSchema = z.object({
    idpartie: z
        .string()
        .min(1, "Veuillez rentrer un identifiant valide"),
    password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
})

type FormData = z.infer<typeof formSchema>;


type PartieRecente = {
    id_game: number;
    game_name: string | null;
    last_connection: string | null;
};

const FormJoinGame = function () {

    const navigate = useNavigate();

    const { user } = useUser();
    const { setGame } = useGame();

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [partiesRecentes, setPartiesRecentes] = useState<PartieRecente[]>([]);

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

    useEffect(() => {
        if (!submittedData || !user?.id_user) return;

        const checkAndJoin = async () => {
            try {
                // 1) Vérifier le mot de passe de la partie
                const resGame = await fetch(
                    "http://localhost/api/games/" + submittedData.idpartie,
                    {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                    }
                );

                if (!resGame.ok) {
                    throw new Error(`Erreur HTTP: ${resGame.status}`);
                }

                const dataGame = await resGame.json();

                if (submittedData.password !== dataGame.data.password) {
                    throw new Error("Le mot de passe n'est pas correct");
                }

                const nowDateTime = getNowDateTime();

                const resJoin = await fetch(
                    "http://localhost/api/player_lists/join",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            id_game: Number(submittedData.idpartie),
                            id_player: user.id_user,
                            last_connection: nowDateTime,
                        }),
                    }
                );

                if (!resJoin.ok) {
                    throw new Error(`Erreur HTTP join: ${resJoin.status}`);
                }

                // 3) Tout est OK → reset + navigation
                setSubmittedData(null);
                setError(null);

                setGame({
                    id_game: dataGame.data.id_game,   // adapte selon ta réponse API
                    password: dataGame.data.password,
                    game_name : dataGame.data.game_name,
                });

                navigate("/maps");
            } catch (error: any) {
                console.error("Erreur:", error);
                setError(error.message ?? "Erreur lors de la connexion à la partie");
            }
        };

        checkAndJoin();
    }, [submittedData, user?.id_user, navigate]);


    useEffect(() => {
        if (!user?.id_user) return;

        const requestOptions = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        };
        fetch("http://localhost/api/games?recent=1&player_id=" + user.id_user + "&limit=3", requestOptions)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log("Réponse games recent:", data);
                setPartiesRecentes(data.data ?? []);
            })
            .catch((error) => {
                console.error("Erreur:", error);
            });
    }, [user?.id_user]);

    return <>
        <div className="BodyRejoindrePartie">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="TextFieldIdPartie">
                    {/* Menu déroulant des parties récentes */}
                    <div className={`PartiesRecentesMenu ${isOpen ? "visible" : ""}`}>
                        {partiesRecentes.length === 0 && (
                            <div className="PartieRecenteItem">
                                Aucune partie récente trouvée
                            </div>
                        )}

                        {partiesRecentes.map((game) => (
                            <button
                                key={game.id_game}
                                type="button"
                                className="PartieRecenteItem"
                                onClick={() => {
                                    setValue("idpartie", String(game.id_game), {
                                        shouldValidate: true,
                                        shouldDirty: true,
                                    });
                                    setIsOpen(false);
                                }}
                            >
                                {game.game_name ?? "Partie sans nom"} (#{game.id_game})
                                {game.last_connection && (
                                    <span className="PartieDate">
                                        {" "}
                                        - Dernière connexion : {game.last_connection}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="InputWithHistory">
                        <TextField
                            label="Identifiant de partie"
                            Labelregister="idpartie"
                            placeholder="Rentrer l'identifiant de Partie"
                            required
                            register={register}
                            erreur={{
                                message: errors.idpartie?.message,
                                visible: !!errors.idpartie,
                            }}
                        />

                        <button
                            className={`PartiesRecentesButton ${isOpen ? "open" : ""}`}
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                        >
                            Historique
                        </button>
                    </div>
                </div>



                <PasswordInput
                    label="Mot de passe de la partie"
                    Labelregister="password"
                    placeholder="Rentrez le mot de passe de la partie"
                    required
                    register={register}
                    erreur={{ message: errors.password?.message, visible: !!errors.password }}
                />

                <button className="Validation" type="submit">Rejoindre la partie</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </div >
    </>
}

export default FormJoinGame;