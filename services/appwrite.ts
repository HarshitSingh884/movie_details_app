//track the searches made by user

import { Client, ID, Query, TablesDB } from 'react-native-appwrite';
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;
 

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
    .setPlatform('com.hs.movieapp');


//     client
//   .setEndpoint('https://<REGION>.cloud.appwrite.io/v1')
//   .setProject('66e943139f030e2feaf8')   // Your Project ID
//   .setPlatform('com.example.my-app');   // Your package name / bundle identifier



const tables = new TablesDB(client);    


export const updateSearchCount = async (query: string, movie: Movie) => {

    try{
         const results = await tables.listRows(DATABASE_ID,TABLE_ID, [
            Query.equal('searchTerm', query)
        ]);

        // check if a record of that search has already been stored
        if(results.rows.length > 0){
            const existingMovie = results.rows[0];
            await tables.updateRow(DATABASE_ID,TABLE_ID,existingMovie.$id,{
                count : existingMovie.count + 1
            })
        }

        else{
            await tables.createRow(DATABASE_ID, TABLE_ID, ID.unique(), {
                searchTerm: query,
                movie_id: movie.id, 
                title: movie.title,
                count: 1,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            })
        }

    console.log(results.rows);    
    }catch(error){
        console.log(error);
        throw error;
    }

   

    
    // if a document is found increment the searchCount field
    // if no document is found create a new document in AppWrite Database -> 1
}


export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> =>{

    try{
        const result = await tables.listRows(DATABASE_ID,TABLE_ID, [
            Query.limit(5),
            Query.orderDesc('count')
        ]);

        return result.rows as unknown as TrendingMovie[]; 

    }catch(error){
        console.log(error);
        return undefined;
    }

}