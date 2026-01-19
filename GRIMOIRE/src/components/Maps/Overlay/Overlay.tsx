import './overlay.css';

import type { ComponentProps } from 'react';

import { LeftWindowStates, RightWindowStates } from '@data/Maps/States.ts'

import { Animate } from '@components/Common/Animation/Animate.tsx';

import { Topbar } from './topbar/Topbar.tsx';
import { MapsEditor } from './windows/MapsEditor/MapsEditor.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerView } from './windows/MarkerView/MarkerView.tsx';
import { useInputContext, useOverlayContext } from '@components/Maps/MapsProvider.tsx';

import { useGame } from "@components/context/GameInfoContext";

export function Overlay({ ...remain }: ComponentProps<'div'>) {

    const { selectedMarkerId } = useInputContext();

    const { isView, rightWindowState, isHelpOpen, setIsHelpOpen, leftWindowState } = useOverlayContext();

    const { game } = useGame();

    return (
        <div id='map-overlay' {...remain}>
            <Topbar 
                id='topbar'
            />

            <Animate
                show={ leftWindowState === LeftWindowStates.Maps }
                animation={{ 
                    from: { transform: 'translateX(-120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MapsEditor
                    id='maps-editor' 
                    isView={isView} 
                />
            </Animate>

            <Animate
                show={isHelpOpen}
                animation={{
                    from: { transform: 'translateX(-120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms',
                }}
                unmountOnExit={true}
            >
                <div id="help-overlay" className="help-overlay">
                    <div className="help-header">
                        <h2>Informations de la partie</h2>
                        <button
                            className="help-close"
                            onClick={() => setIsHelpOpen(false)}
                        >
                            ×
                        </button>
                    </div>
                    <div className="help-content">
                        <p>
                            <strong>Nom de la partie :</strong> {game?.game_name}
                        </p>
                        <p>
                            <strong>ID de la partie :</strong> {game?.id_game}
                        </p>
                        <p>
                            <strong>Mot de passe :</strong> {game?.password}
                        </p>
                    </div>
                </div>
            </Animate>

            <Animate
                show={selectedMarkerId && isView ? true : false}
                animation={{
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerView
                    id='marker-view'
                />
            </Animate>

            <Animate
                show={rightWindowState === RightWindowStates.Marker && !isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-creator'
                />
            </Animate>

            <Animate
                show={rightWindowState === RightWindowStates.Cursor && selectedMarkerId && !isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-editor'
                    isEditing
                />
            </Animate>
        </div>
    )
}