# Build a hierarchical tree from tabular data

Converts a data frame and an ordered set of columns into a nested
hierarchy suitable for the Shiny input component.

## Usage

``` r
buildHierarchyTree(data, levels)
```

## Arguments

- data:

  A data frame containing the hierarchy columns.

- levels:

  A character vector with column names, ordered from highest to lowest
  hierarchy level.

## Value

A list representing the hierarchy tree.

## Examples

``` r
data <- data.frame(
  year = c(2026, 2026, 2026),
  month = c("January", "January", "February"),
  day = c(1, 2, 1)
)
buildHierarchyTree(data, c("year", "month", "day"))
#> [[1]]
#> [[1]]$id
#> [1] "2026"
#> 
#> [[1]]$label
#> [1] "2026"
#> 
#> [[1]]$value
#> [1] 2026
#> 
#> [[1]]$valueType
#> [1] "double"
#> 
#> [[1]]$level
#> [1] 1
#> 
#> [[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$levelIndex
#> [1] 1
#> 
#> [[1]]$parentId
#> NULL
#> 
#> [[1]]$path
#> [[1]]$path[[1]]
#> [[1]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> 
#> [[1]]$expanded
#> [1] TRUE
#> 
#> [[1]]$children
#> [[1]]$children[[1]]
#> [[1]]$children[[1]]$id
#> [1] "2026::January"
#> 
#> [[1]]$children[[1]]$label
#> [1] "January"
#> 
#> [[1]]$children[[1]]$value
#> [1] "January"
#> 
#> [[1]]$children[[1]]$valueType
#> [1] "character"
#> 
#> [[1]]$children[[1]]$level
#> [1] 2
#> 
#> [[1]]$children[[1]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[1]]$levelIndex
#> [1] 2
#> 
#> [[1]]$children[[1]]$parentId
#> [1] "2026"
#> 
#> [[1]]$children[[1]]$path
#> [[1]]$children[[1]]$path[[1]]
#> [[1]]$children[[1]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$children[[1]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$children[[1]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$children[[1]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> [[1]]$children[[1]]$path[[2]]
#> [[1]]$children[[1]]$path[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[1]]$path[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[1]]$path[[2]]$value
#> [1] "January"
#> 
#> [[1]]$children[[1]]$path[[2]]$id
#> [1] "2026::January"
#> 
#> 
#> 
#> [[1]]$children[[1]]$expanded
#> [1] FALSE
#> 
#> [[1]]$children[[1]]$children
#> [[1]]$children[[1]]$children[[1]]
#> [[1]]$children[[1]]$children[[1]]$id
#> [1] "2026::January::1"
#> 
#> [[1]]$children[[1]]$children[[1]]$label
#> [1] "1"
#> 
#> [[1]]$children[[1]]$children[[1]]$value
#> [1] 1
#> 
#> [[1]]$children[[1]]$children[[1]]$valueType
#> [1] "double"
#> 
#> [[1]]$children[[1]]$children[[1]]$level
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[1]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[1]]$children[[1]]$levelIndex
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[1]]$parentId
#> [1] "2026::January"
#> 
#> [[1]]$children[[1]]$children[[1]]$path
#> [[1]]$children[[1]]$children[[1]]$path[[1]]
#> [[1]]$children[[1]]$children[[1]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[2]]
#> [[1]]$children[[1]]$children[[1]]$path[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[2]]$value
#> [1] "January"
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[2]]$id
#> [1] "2026::January"
#> 
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[3]]
#> [[1]]$children[[1]]$children[[1]]$path[[3]]$level
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[3]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[3]]$value
#> [1] 1
#> 
#> [[1]]$children[[1]]$children[[1]]$path[[3]]$id
#> [1] "2026::January::1"
#> 
#> 
#> 
#> [[1]]$children[[1]]$children[[1]]$expanded
#> [1] FALSE
#> 
#> [[1]]$children[[1]]$children[[1]]$children
#> list()
#> 
#> 
#> [[1]]$children[[1]]$children[[2]]
#> [[1]]$children[[1]]$children[[2]]$id
#> [1] "2026::January::2"
#> 
#> [[1]]$children[[1]]$children[[2]]$label
#> [1] "2"
#> 
#> [[1]]$children[[1]]$children[[2]]$value
#> [1] 2
#> 
#> [[1]]$children[[1]]$children[[2]]$valueType
#> [1] "double"
#> 
#> [[1]]$children[[1]]$children[[2]]$level
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[2]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[1]]$children[[2]]$levelIndex
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[2]]$parentId
#> [1] "2026::January"
#> 
#> [[1]]$children[[1]]$children[[2]]$path
#> [[1]]$children[[1]]$children[[2]]$path[[1]]
#> [[1]]$children[[1]]$children[[2]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[2]]
#> [[1]]$children[[1]]$children[[2]]$path[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[2]]$value
#> [1] "January"
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[2]]$id
#> [1] "2026::January"
#> 
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[3]]
#> [[1]]$children[[1]]$children[[2]]$path[[3]]$level
#> [1] 3
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[3]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[3]]$value
#> [1] 2
#> 
#> [[1]]$children[[1]]$children[[2]]$path[[3]]$id
#> [1] "2026::January::2"
#> 
#> 
#> 
#> [[1]]$children[[1]]$children[[2]]$expanded
#> [1] FALSE
#> 
#> [[1]]$children[[1]]$children[[2]]$children
#> list()
#> 
#> 
#> 
#> 
#> [[1]]$children[[2]]
#> [[1]]$children[[2]]$id
#> [1] "2026::February"
#> 
#> [[1]]$children[[2]]$label
#> [1] "February"
#> 
#> [[1]]$children[[2]]$value
#> [1] "February"
#> 
#> [[1]]$children[[2]]$valueType
#> [1] "character"
#> 
#> [[1]]$children[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[2]]$levelIndex
#> [1] 2
#> 
#> [[1]]$children[[2]]$parentId
#> [1] "2026"
#> 
#> [[1]]$children[[2]]$path
#> [[1]]$children[[2]]$path[[1]]
#> [[1]]$children[[2]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$children[[2]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$children[[2]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$children[[2]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> [[1]]$children[[2]]$path[[2]]
#> [[1]]$children[[2]]$path[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[2]]$path[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[2]]$path[[2]]$value
#> [1] "February"
#> 
#> [[1]]$children[[2]]$path[[2]]$id
#> [1] "2026::February"
#> 
#> 
#> 
#> [[1]]$children[[2]]$expanded
#> [1] FALSE
#> 
#> [[1]]$children[[2]]$children
#> [[1]]$children[[2]]$children[[1]]
#> [[1]]$children[[2]]$children[[1]]$id
#> [1] "2026::February::1"
#> 
#> [[1]]$children[[2]]$children[[1]]$label
#> [1] "1"
#> 
#> [[1]]$children[[2]]$children[[1]]$value
#> [1] 1
#> 
#> [[1]]$children[[2]]$children[[1]]$valueType
#> [1] "double"
#> 
#> [[1]]$children[[2]]$children[[1]]$level
#> [1] 3
#> 
#> [[1]]$children[[2]]$children[[1]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[2]]$children[[1]]$levelIndex
#> [1] 3
#> 
#> [[1]]$children[[2]]$children[[1]]$parentId
#> [1] "2026::February"
#> 
#> [[1]]$children[[2]]$children[[1]]$path
#> [[1]]$children[[2]]$children[[1]]$path[[1]]
#> [[1]]$children[[2]]$children[[1]]$path[[1]]$level
#> [1] 1
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[1]]$levelName
#> [1] "year"
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[1]]$value
#> [1] 2026
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[1]]$id
#> [1] "2026"
#> 
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[2]]
#> [[1]]$children[[2]]$children[[1]]$path[[2]]$level
#> [1] 2
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[2]]$levelName
#> [1] "month"
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[2]]$value
#> [1] "February"
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[2]]$id
#> [1] "2026::February"
#> 
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[3]]
#> [[1]]$children[[2]]$children[[1]]$path[[3]]$level
#> [1] 3
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[3]]$levelName
#> [1] "day"
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[3]]$value
#> [1] 1
#> 
#> [[1]]$children[[2]]$children[[1]]$path[[3]]$id
#> [1] "2026::February::1"
#> 
#> 
#> 
#> [[1]]$children[[2]]$children[[1]]$expanded
#> [1] FALSE
#> 
#> [[1]]$children[[2]]$children[[1]]$children
#> list()
#> 
#> 
#> 
#> 
#> 
#> 
```
