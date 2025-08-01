import { reactive } from 'vue'

const filterList = reactive({
  All: true,
  Active: false,
  Inactive: false,
})

export default function useFilter() {
  const disableFilter = () => {
    Object.entries(filterList).map(([key, _]) => (filterList[key] = false))
  }

  return {
    filterList,
    disableFilter,
  }
}
