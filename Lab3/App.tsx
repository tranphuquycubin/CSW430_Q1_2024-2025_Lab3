import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';


import ProductList from './Products/Products';
import ProductAdd from './Products/Product_Add';
import ProductDetail from './Products/Product_Detail';
import ProductSearch from './Products/Product_Search';

export default function App() {
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    { key: 'productList', title: 'Products', focusedIcon: 'format-list-bulleted' },
    { key: 'productAdd', title: 'Add', focusedIcon: 'text-box-plus' },  
    { key: 'productSearch', title: 'Search', focusedIcon: 'text-search' },
    { key: 'productDetail', title: 'Detail', focusedIcon: 'text-long' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    productList: ProductList,
    productAdd: ProductAdd,
    productSearch: ProductSearch,
    productDetail: ProductDetail,
  });

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
        />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
