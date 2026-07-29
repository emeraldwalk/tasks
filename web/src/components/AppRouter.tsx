import { Route, Router } from '@solidjs/router'
import { Layout } from './Layout'
import { ChapterGroupList } from './ChapterGroupList'
import { HistoryList } from './HistoryList'
import { PlanSettings } from './PlanSettings'
import { ListToolbar } from './ListToolbar'
import { getBookNamesMap, getChapterData } from '../utils/dataUtils'
import { groupByBook, groupByDay } from '../utils/groupUtils'
import { useApi } from './ApiContext'
import { createMemo } from 'solid-js'

export function AppRouter() {
  const api = useApi()

  const chapters = getChapterData()
  const bookNames = getBookNamesMap(chapters)
  const bookGroups = groupByBook(chapters)
  const planGroups = createMemo(() =>
    groupByDay(chapters, api.getAllTags(), api.perDayTagData(), api.targetDays()),
  )

  return (
    <Router base={import.meta.env.BASE_URL} root={Layout}>
      <Route
        path="/"
        component={() => (
          <>
            <ListToolbar showPlanPicker />
            <ChapterGroupList data={planGroups()} />
          </>
        )}
      />
      <Route
        path="/books"
        component={() => (
          <>
            <ListToolbar />
            <ChapterGroupList data={bookGroups} sortProgressToTop />
          </>
        )}
      />

      <Route
        path="/history"
        component={() => <HistoryList data={bookNames} />}
      />

      <Route path="/settings" component={() => <PlanSettings />} />
    </Router>
  )
}
