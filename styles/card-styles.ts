import { StyleSheet } from "react-native";

export const cardStyles = (colors: any) =>
    StyleSheet.create({
        cardItemsTittle: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 5
        },

        cardTittleSub: {
            flexDirection: 'column'
        },

        cardImage: {
            width: 40,
            height: 40,
            resizeMode: 'contain',
            borderRadius: 30
        },

        cardImageDate: {
            flexDirection: 'column',
            alignItems: 'center',
        },

        cardComplete: {
            width: '90%',
            backgroundColor: colors.white,
            borderRadius: 24,
            padding: 20,
            margin: 8,
        },

        cardList: {
            width: '100%',
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center'
        },

        tittleText: {
            fontSize: 18,
            fontFamily: 'Inter',
            color: '#1C1C1E'
        },

        secondaryText: {
            fontSize: 12,
            fontFamily: 'Roboto',
            color: '#8E8E93'
        },

        taskOpenContainer: {
            flex: 1,
            alignItems: 'center',
            padding: 20,
            gap: 0,
            paddingTop: 20
        },

        imageContainer: {
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: '#f0f0f0',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20
        },

        largeImage: {
            width: 80,
            height: 80
        },

        title: {
            fontSize: 24,
            textAlign: 'center',
            marginBottom: 20
        },

        subtitle: {
            fontSize: 16,
            textAlign: 'center',
            marginBottom: 20,
            opacity: 0.7,
        },

        descriptionCard: {
            width: '100%',
            borderRadius: 15,
            padding: 20,
            marginBottom: 20
        },

        descriptionText: {
            fontSize: 14,
            lineHeight: 22,
            textAlign: 'center',
        },

        dateCard: {
            width: '100%',
            borderRadius: 15,
            padding: 20,
            alignItems: 'center'
        },

        dateLabel: {
            fontSize: 12,
            marginBottom: 5,
            opacity: 0.8,
        },

        dateText: {
            fontSize: 20,
        },

    })