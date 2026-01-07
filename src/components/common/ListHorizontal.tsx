import React from 'react'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { FlashList } from '@shopify/flash-list';

type ListHorizontalProps = {
    data: Array<any>,
    renderItem: any,
    ItemSeparatorComponent: React.ComponentType<any> | null | undefined,
    ListHeaderComponent: React.ComponentType<any> | null | undefined,
    ListFooterComponent: React.ComponentType<any> | null | undefined,
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void,
}

const ListHorizontal = React.memo((props: ListHorizontalProps) => {

    const {
        data,
        renderItem,
        ItemSeparatorComponent,
        ListHeaderComponent,
        ListFooterComponent,
        onScroll,
    } = props;

    return (
        <FlashList
            data={data}
            renderItem={renderItem}
            horizontal={true}
            ItemSeparatorComponent={ItemSeparatorComponent}
            ListHeaderComponent={ListHeaderComponent}
            ListFooterComponent={ListFooterComponent}
            onScroll={onScroll}
        />
    )
});

export default ListHorizontal;