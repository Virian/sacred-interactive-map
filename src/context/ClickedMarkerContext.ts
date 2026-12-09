import { createContext, type Dispatch, type SetStateAction } from 'react';

import type { Marker } from '../types';

interface ClickedMarkerContextProps {
  clickedMarker: Marker | null;
  setClickedMarker: Dispatch<SetStateAction<Marker | null>>;
}

const ClickedMarkerContext = createContext<ClickedMarkerContextProps>({
  clickedMarker: null,
  setClickedMarker: () => {},
});

export default ClickedMarkerContext;
