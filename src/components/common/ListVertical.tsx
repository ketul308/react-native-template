import React from 'react'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { FlashList } from '@shopify/flash-list';

type ListVerticalProps = {
    data: Array<any>,
    renderItem: any,
    keyExtractor: any
    ItemSeparatorComponent: React.ComponentType<any> | null | undefined,
    ListHeaderComponent: React.ComponentType<any> | null | undefined,
    ListFooterComponent: React.ComponentType<any> | null | undefined,
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void,
}

const ListVertical = React.memo((props: ListVerticalProps) => {

    const {
        data,
        renderItem,
        keyExtractor = (_: any, index: number) => index.toString(),
        ItemSeparatorComponent,
        ListHeaderComponent,
        ListFooterComponent,
        onScroll,
    } = props;

    return (
        <FlashList
            data={data}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            horizontal={false}
            ItemSeparatorComponent={ItemSeparatorComponent}
            ListHeaderComponent={ListHeaderComponent}
            ListFooterComponent={ListFooterComponent}
            onScroll={onScroll}
        />
    )
});

export default ListVertical;