<template>
  <div>
    <h1>Lista de Pets 🐶</h1>

    <button @click="buscarPets">Carregar Pets</button>

    <ul>
      <li v-for="pet in pets" :key="pet.id">
        {{ pet.nomeCompleto }} - {{ pet.idade }}
      </li>
    </ul>
  </div>
</template>

<script>
import { api } from "../services/api";

export default {
  data() {
    return {
      pets: []
    };
  },
  methods: {
    async buscarPets() {
      try {
        const response = await api.get("/pets");
        this.pets = response.data;
      } catch (error) {
        console.error("Erro ao buscar pets:", error);
      }
    }
  }
};
</script>
