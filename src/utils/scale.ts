import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');
const guidelineBaseWidth = 375; // Base width for scaling
const guidelineBaseHeight = 812; // Base height for scaling

const scaleWidth = (size: number) => (width / guidelineBaseWidth) * size;
const scaleHeight = (size: number) => (height / guidelineBaseHeight) * size;
const scaleFont = (size: number) => size * PixelRatio.getFontScale();

const Scale = {
    scaleWidth,
    scaleHeight,
    scaleFont,
}

export default Scale;