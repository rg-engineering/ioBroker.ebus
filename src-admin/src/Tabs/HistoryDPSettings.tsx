/* eslint-disable prefer-template */
/* eslint-disable quote-props */
/* eslint-disable prettier/prettier */
import React, { useCallback } from 'react';
import {
    I18n,
    type AdminConnection,
    type IobTheme,
    type ThemeName,
    type ThemeType,
} from '@iobroker/gui-components';

import type { ebusAdapterConfig, SettingDP } from "../types";

import {
    Box,
    Typography,
} from '@mui/material';
//import AddIcon from '@mui/icons-material/Add';
//import DeleteIcon from '@mui/icons-material/Delete';

import BoxDivider from '../Components/BoxDivider'
import DP_table from '../Components/DP_table'

interface SettingsProps {
    common: ioBroker.InstanceCommon;
    native: ebusAdapterConfig;
    instance: number;
    adapterName: string;
    socket: AdminConnection;
    changeNative: (native: ioBroker.AdapterConfig) => void;
    themeName: ThemeName;
    themeType: ThemeType;
    theme: IobTheme;
    systemConfig: ioBroker.SystemConfigObject;
    rooms?: Record<string, ioBroker.EnumObject>;
    functions?: Record<string, ioBroker.EnumObject>;
    alive: boolean;
}

export default function HistoryDPSettings(props: SettingsProps): React.JSX.Element {

    console.log("HistoryDPSettings render " + JSON.stringify(props.native));

    // Fügt einen neuen HistoryDP hinzu
    const addHistoryDP = useCallback(() => {

        console.log("addHistoryDP pressed");
        const newDPs = Array.isArray(props.native.HistoryDPs) ? [...props.native.HistoryDPs] : [];
        // DP_table erwartet ein leeres Objekt oder Default-Werte
        newDPs.push({
            
            name: 'new'
        });
        props.changeNative({ ...props.native, HistoryDPs: newDPs });
    }, [props.native, props.changeNative]);

    // Aktualisiert einen bestehenden HistoryDP
    const updateHistoryDP = useCallback((index: number, field: keyof SettingDP, value: any) => {
        console.log("Updating HistoryDP at index " + index + ": " + JSON.stringify({ [field]: value }));

        const newList = (props.native.HistoryDPs.map((t, i) => i === index ? { ...t, [field]: value } : t));
                props.changeNative({ ...props.native, HistoryDPs: newList });
        
    }, [props.native, props.changeNative]);

    // Entfernt einen HistoryDP
    const removeHistoryDP = useCallback((index: number) => {
        console.log("Removing HistoryDP at index " + index);
        const newDPs = Array.isArray(props.native.HistoryDPs) ? [...props.native.HistoryDPs] : [];
        if (index >= 0 && index < newDPs.length) {
            newDPs.splice(index, 1);
            props.changeNative({ ...props.native, HistoryDPs: newDPs });
        }
    }, [props.native, props.changeNative]);

    return (
        <Box style={{ width: 'calc(100% - 8px)', minHeight: '100%' }}>
            <Box
                style={{ margin: 10 }}
            >
                <BoxDivider
                    Name={I18n.t('datapoints')}
                    theme={props.theme}
                />

                <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                    sx={{ my: 1, whiteSpace: 'pre-line' }}
                >
                    {I18n.t('hint_ebusd_history')}
                </Typography>

                <DP_table
                    settingName={I18n.t('history DPs')}
                    settings={props.native.HistoryDPs}
                    socket={props.socket}
                    theme={props.theme}
                    themeName={props.themeName}
                    themeType={props.themeType}
                    onAdd={addHistoryDP}
                    onUpdate={updateHistoryDP}
                    onRemove={removeHistoryDP}
                    addButtonTooltip={I18n.t('add a new history datapoint')}
                    useAllColumns={false}
                >
                </DP_table>
            </Box>
        </Box>
    );
}
