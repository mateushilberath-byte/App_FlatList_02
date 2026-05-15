import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
      container: {
    flex: 1,
    backgroundColor: '#f5f5f5', 
    paddingHorizontal: 16,
  },
  
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerFlags: {
    width: width * 0.5,
    height: 30,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },

  cardItem: {
    backgroundColor: '#b0cde6', 
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    width: '100%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  countryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  capitalText: {
    fontSize: 14,
    color: '#555555',
  },

  
  separator: {
    height: 12, 

  },
  footerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 25,
    marginTop: 10,
  },
  footerFlags: {
    width: width * 0.5,
    height: 30,
    resizeMode: 'contain',
  },
});

export default styles;