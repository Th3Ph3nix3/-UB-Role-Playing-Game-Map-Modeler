import { WarningIcon } from "@phosphor-icons/react";

export function BoutonConfirmation(props: { onClick: () => void; texte: string }) {
    return (<>
        <div className="divBoutonConfirmation">
            <button className="BoutonConfirmationParametres" onClick={props.onClick}>
                {props.texte}
            </button>
            <div className="LabelWarningBoutonConfirmation">
                <span className="WarningIconBoutonConfirmation">
                    <WarningIcon weight="bold" size={64} fill="#403636" />
                </span>
                <b>
                    Attention : cette action est irreversible
                </b>
            </div>
        </div>
    </>)
}