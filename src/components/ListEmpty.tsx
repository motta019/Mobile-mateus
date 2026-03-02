/** 
 * Componetes de lista vazia
 * Exibido quando não ha tarefas
 */
import { View, Text, Stylesheet } from "react-native";
import { MESSAGES} from "../utils/constants";
import type { ListEmptyProps } from "../types";
import {colors, spacing, typography} from "../styles/theme";

export const ListEmpty = ({ title, description} : ListEmptyprops) => ( 
    //container centralizado para estado vazio
    <View style = {Styles.emptystate}>
        <text style = {Styles.emptystitle}>
            {/* usa o titulo customizado ou padrão*/}
            {title || MESSAGES.EMPTY_TITLE}
        </text>
        <text style = {Styles.emptDescription}>
            {/* usa o titulo customizado ou padrão*/}
            {title || MESSAGES.EMPTY_DESCRIPTION}
        </text>
    </View>
)