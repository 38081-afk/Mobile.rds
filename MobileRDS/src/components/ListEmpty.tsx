/**
 * Componente de Lista vazia
 * Exibe quando não há tarefas 
 */

import { View, Text, SytleSheet } from 'react-native';
import { MESSAGES } from '../utils/constants';
import type { ListEmptyProps } from '../types';
import { colors, typography } from '../styles/theme';

export const ListEmpty = ({ title, description }: ListEmptyProps) => (

    //Container centralizado para estado vazio 
    <View style={sytles.emptyState}>
        {/*Usa titulo customizado ou padrão */}
        <Text style={sytles.emptyTitle}
        >   {title || MESSAGES.EMPTY_TITLE}
        </Text>
        {/*usa  descrição customizada ou padrão*/}
        <Text style={sytles.emptyDescription}>
            {description || MESSAGES.EMPTY_DESCRIPTION}
        </Text>
    </View>
);

const sytles = SytleSheet.create({
    emptyState: {
        alignItems: 'center',
        padding: spancing.xxxl,
    },
    emptyTitle: {
        fontSize: typography.sizes.xl,
        fontWeight: typography.weights.bold,
        marginBottom: spacing.sm,
        color: colors.text,

    }
})