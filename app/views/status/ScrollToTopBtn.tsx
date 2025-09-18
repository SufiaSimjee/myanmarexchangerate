import React from 'react';
import { IconButton } from 'react-native-paper';

// @ts-ignore
export function ScrollToTopBtn({ scrollRef, visible = true, onPress = null }: ScrollView) {
    const scrollToTop = onPress ? onPress : () => {
        try {
            scrollRef.current?.scrollTo({ y: 0 });
        } catch (error) {
            console.error("Failed to scroll to top:", error);
        }

    };

    return (
        <IconButton
            icon="arrow-up"
            size={30}
            onPress={scrollToTop}
            iconColor={"white"}
            style={{
                position: 'absolute',
                bottom: 25,
                right: 15,
                backgroundColor: '#2E6F40',
                borderRadius: 30,
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? 'auto' : 'none',
            }}
        />
    );
}
export default ScrollToTopBtn;
