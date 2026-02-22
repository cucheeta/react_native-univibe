import { fireEvent, render } from "@testing-library/react-native";
import { Image } from "react-native";
import Card from '../Card';

describe("Card Component Tests", () => {

    test("Renderiza correctamente las props de texto", () => {
        const { getByText } = render(<Card
            title={'Proyecto Programación'}
            subtitle={'Java básico'}
            description={'Desarrollo del primer programa en Java'}
            date={'18-09-2024'}
            colorImage={require("@/assets/images/yellowImg.png")}
            onPress={() => {}}
            />);

        expect(getByText("Proyecto Programación")).toBeTruthy();
        expect(getByText("Java básico")).toBeTruthy();
        expect(getByText("Desarrollo del primer programa en Java")).toBeTruthy();
        expect(getByText('18-09-2024')).toBeTruthy();
    });

    test("Ejecuta onPress al presionar la card", () => {
        let fuePresionado = false;
        const handlePress = () => { fuePresionado = true; };

        const { getByText } = render(<Card
            title={'Proyecto Programación'}
            subtitle={'Java básico'}
            description={'Desarrollo del primer programa en Java'}
            date={'18-09-2024'}
            colorImage={require("@/assets/images/yellowImg.png")}
            onPress={handlePress}
        />);

        fireEvent.press(getByText('Proyecto Programación'));
        expect(fuePresionado).toBe(true);
    });

    test("Renderiza colorImage correctamente", () => {
        const imageSource = require("@/assets/images/yellowImg.png");

        const { UNSAFE_getByType } = render(<Card
            title={'Proyecto Programación'}
            subtitle={'Java básico'}
            description={'Desarrollo del primer programa en Java'}
            date={'18-09-2024'}
            colorImage={imageSource}
            onPress={() => {}}
        />);

        const image = UNSAFE_getByType(Image);
        expect(image.props.source).toBe(imageSource);
    });
})
